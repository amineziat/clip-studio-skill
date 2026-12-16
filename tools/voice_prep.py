"""Voice prep for the voiceover you record or download: loudness, silence trim, optional tempo, word times, gates.
python tools/voice_prep.py <your voiceover> <tempo> <out_dir>
    usual: python tools/voice_prep.py episodes/<name>/voice/raw.mp3 1.0 episodes/<name>/voice
The voiceover is one file of the whole script (mp3, m4a or wav; anything ffmpeg reads), not named voice.wav.
Tempo 1.0 = as it was read. Writes voice.wav (48 kHz mono 24-bit, the file every render and mix reads), words.json (w,s,e),
voice_gates.json (pace, gaps, and the loudness before and after). Never time-stretches beyond atempo; keeps breaths.

Loudness: a downloaded voice (an ElevenLabs mp3, say) is usually quiet. It is raised to -12 LUFS integrated with the true
peak below -1 dBTP (user 2026-12-16: -14 sounded quiet next to TikTok). YouTube turns it down to -14; TikTok and Reels play it
about as is. Louder than -12 needs the limiter to crush the voice by 15-20 dB, so -12 is the ceiling.
The voice is raised to it without adding noise or distortion: the gain goes on speech only (the pauses keep their own
quiet level, so the noise floor is not raised), and a 4x-oversampled look-ahead limiter catches the few loudest peaks
instead of clipping them. No compression, EQ or pitch change beyond a 70 Hz high-pass against rumble.
Meter, limiter and the master loop live in tools/audio_level.py, shared with the SFX mixer (tools/sfx_pick.py)."""
import sys, json, subprocess, statistics, os, re
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import audio_level as A
from audio_level import SR, db
OPEN_BELOW_SPEECH = 38.0           # dB under the speech level that still counts as voice (breaths stay above it)
FIRST_PASS_I = -14.0               # raise and limit to here first, then a second limiter pass up to TARGET_I: two gentle passes
                                   # limit far less than one jump (one jump to -12 crushed peaks by ~18 dB; two passes, as tested
                                   # and approved by the user 2026-12-16, by ~10 then ~7.5)

def decode(path, af):
    """any audio file -> float mono at 48 kHz, through an ffmpeg filter chain"""
    cmd = ["ffmpeg", "-loglevel", "error", "-i", path, "-af", af, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"]
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.float32).astype(np.float64)

def ffilter(x, af):
    """float samples through an ffmpeg filter chain"""
    cmd = ["ffmpeg", "-loglevel", "error", "-f", "f32le", "-ac", "1", "-ar", str(SR), "-i", "-", "-af", af, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"]
    out = subprocess.run(cmd, input=x.astype(np.float32).tobytes(), capture_output=True, check=True).stdout
    return np.frombuffer(out, np.float32).astype(np.float64)

def frames_rms(x, n):
    m = len(x) // n
    return np.sqrt(np.mean(x[:m * n].reshape(m, n) ** 2, axis=1))

def pause_noise(x):
    """(noise in the pauses in dBFS, speech level minus that noise in dB) from 50 ms windows; pauses = more than 40 dB
    under the speech level (95th percentile window); None when the file has no such pause"""
    e = db(frames_rms(x, SR // 20))
    speech = np.percentile(e, 95)
    q = e[e < speech - 40]
    return (round(float(np.median(q)), 1), round(float(speech - np.median(q)), 1)) if len(q) else (None, None)

def speech_gain(x, gain_db):
    """gain_db on the voice; the pauses are only turned down, never up; opens 15 ms before a sound, holds 60 ms, 10 ms ramps"""
    blk = SR // 1000                                    # 1 ms blocks
    e = db(frames_rms(x, blk * 10))                     # 10 ms level
    voice = np.repeat(e > np.percentile(e, 95) - OPEN_BELOW_SPEECH, 10).astype(float)
    held = np.convolve(voice, np.ones(76), mode="full")[15:15 + len(voice)] > 0
    ramp = np.convolve(held.astype(float), np.ones(10) / 10, mode="same")
    g = np.interp(np.arange(len(x)), np.arange(len(ramp)) * blk + blk / 2, ramp)
    pause = min(gain_db, 0.0)
    return x * 10 ** ((pause + (gain_db - pause) * g) / 20)

def prepare(raw, tempo, wav):
    """raw voiceover -> loud, trimmed voice.wav; returns the loudness numbers"""
    x = decode(raw, "highpass=f=70")
    i0, tp0 = A.measure(x)
    if not np.isfinite(i0): sys.exit("The voiceover is silent: " + raw)
    n0 = pause_noise(x)
    x = speech_gain(x, FIRST_PASS_I - i0)               # the voice up to the first pass, the pauses left where they were
    # cut only silence, measured against the speech now at FIRST_PASS_I: a pause longer than 0.28 s (28 dB under it)
    # is shortened to 0.18 s; then atempo; then the tail is trimmed to 0.25 s
    t = f"{FIRST_PASS_I - 28:.0f}dB"
    x = ffilter(x, f"silenceremove=start_periods=1:start_threshold={t}:start_silence=0.05,"
                   f"silenceremove=stop_periods=-1:stop_duration=0.28:stop_threshold={t}:stop_silence=0.18,atempo={tempo},"
                   f"areverse,silenceremove=start_periods=1:start_threshold={t}:start_silence=0.25,areverse")
    y, M0 = A.master(x, target=FIRST_PASS_I)            # first pass: set the level, limit the peaks, measure, correct
    y, M = A.master(y)                                  # second pass up to TARGET_I
    i1, tp1, gr = M["I"], M["TP"], [M0["limiter_max_db"], M["limiter_max_db"]]
    n1 = pause_noise(y)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "f32le", "-ac", "1", "-ar", str(SR), "-i", "-", "-c:a", "pcm_s24le", wav],
                   input=y.astype(np.float32).tobytes(), check=True)
    return {"input_lufs": round(i0, 1), "input_true_peak_dbtp": round(tp0, 1), "output_lufs": round(i1, 1),
            "output_true_peak_dbtp": round(tp1, 1), "limiter_max_db": gr, "pause_noise_in_dbfs": n0[0],
            "pause_noise_out_dbfs": n1[0], "speech_to_noise_in_db": n0[1], "speech_to_noise_out_db": n1[1]}

def main():
    raw, tempo, out = sys.argv[1], float(sys.argv[2]), sys.argv[3]
    os.makedirs(out, exist_ok=True)
    wav = os.path.join(out, "voice.wav")
    if os.path.abspath(raw) == os.path.abspath(wav):
        sys.exit("Name your voiceover something other than voice.wav (for example raw.mp3): this script writes voice.wav.")
    L = prepare(raw, tempo, wav)
    print("loudness", json.dumps(L))
    from faster_whisper import WhisperModel
    m = WhisperModel("small.en", device="cpu", compute_type="int8")
    pcm = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", wav, "-f", "s16le", "-ac", "1", "-ar", "16000", "-"], capture_output=True, check=True).stdout
    audio = np.frombuffer(pcm, np.int16).astype(np.float32) / 32768.0   # decode with ffmpeg: the PC's PyAV does not match faster-whisper 1.2.1
    segs, info = m.transcribe(audio, word_timestamps=True, beam_size=5, vad_filter=False)
    words = [{"w": w.word.strip(), "s": round(float(w.start), 3), "e": round(float(w.end), 3)} for s in segs for w in s.words]
    json.dump(words, open(os.path.join(out, "words.json"), "w"), indent=0)
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", wav], capture_output=True, text=True).stdout)
    gaps = [round(b["s"] - a["e"], 3) for a, b in zip(words, words[1:])]
    sent_gaps = [g for a, g in zip(words, gaps) if re.search(r"[.,?!\"]$", a["w"])]
    talk = sum(w["e"] - w["s"] for w in words) + sum(g for g in gaps if g < 0.12)
    pauses = sum(g for g in gaps if g >= 0.12)
    G = {"duration_s": round(dur, 2), "words": len(words), "words_per_s_overall": round(len(words) / dur, 2),
         "words_per_s_talking": round(len(words) / max(talk, 1e-6), 2),
         "sentence_gap_median": round(statistics.median(sent_gaps), 3) if sent_gaps else None,
         "longest_gap": float(max(gaps)) if gaps else 0.0, "gaps_over_0_5": int(sum(g > 0.5 for g in gaps)),
         "pause_share_pct": round(100 * pauses / dur, 1), "tempo": tempo, "loudness": L,
         "transcript": " ".join(w["w"] for w in words)}
    json.dump(G, open(os.path.join(out, "voice_gates.json"), "w"), indent=1)
    print(json.dumps({k: v for k, v in G.items() if k != "transcript"}))

if __name__ == "__main__":
    main()
