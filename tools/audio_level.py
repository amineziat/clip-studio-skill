"""Loudness meter, true-peak limiter and master pass shared by every sound tool of the skill (one copy, numpy + ffmpeg).

    import audio_level as A
    A.loudness(x)            # (integrated LUFS, max momentary LUFS) of a clip, BS.1770 K-weighting, numpy only
    A.measure(x)             # (integrated LUFS, true peak dBTP) from ffmpeg's EBU R128 meter, the number platforms use
    A.limit(x, ceil_db)      # 4x-oversampled look-ahead true-peak limiter; -> (signal, max reduction dB)
    A.master(x)              # gain to -12 LUFS integrated, limit, measure, correct until true peak < -1 dBTP

x is float samples at 48 kHz, mono (n,) or multichannel (n, ch). Used by tools/sfx_library.py (clip loudness for the
index), tools/sfx_pick.py (levels each effect against the voice, masters the mix) and meant for tools/voice_prep.py,
whose limiter and meter these are (moved here 2026-12-16 so the voice and the mix are measured and limited the same way).
Targets (USER_RULES "NO MUSIC"): -12 LUFS integrated, true peak below -1 dBTP; the limiter ceiling sits 0.5 dB under it so
a platform's re-encode stays below -1 dBTP too."""
import re, subprocess
import numpy as np

SR = 48000
TARGET_I, CEIL_TP = -12.0, -1.0   # user 2026-12-16: -14 sounded too quiet next to TikTok; -12 tested on an ElevenLabs voice
LIMIT_AT = -1.5


def db(x):
    return 20 * np.log10(np.maximum(x, 1e-12))


def _2d(x):
    return x[:, None] if x.ndim == 1 else x


# ---------------------------------------------------------------- BS.1770 meter for clips (numpy only)
def _biquad_resp(b, a, f, sr):
    z = np.exp(-2j * np.pi * f / sr)
    return (b[0] + b[1] * z + b[2] * z * z) / (a[0] + a[1] * z + a[2] * z * z)


_KW = {}


def k_weight(x, sr=SR):
    """K-weighting (BS.1770 shelf + high-pass) applied in the frequency domain"""
    n = len(x)
    nf = 1 << max(10, int(np.ceil(np.log2(n + 1))))
    key = (nf, sr)
    if key not in _KW:
        f = np.fft.rfftfreq(nf, 1 / sr)
        h1 = _biquad_resp([1.53512485958697, -2.69169618940638, 1.19839281085285], [1.0, -1.69065929318241, 0.73248077421585], f, 48000)
        h2 = _biquad_resp([1.0, -2.0, 1.0], [1.0, -1.99004745483398, 0.99007225036621], f, 48000)
        _KW[key] = np.abs(h1 * h2)
    return np.fft.irfft(np.fft.rfft(x, nf) * _KW[key], nf)[:n]


def loudness(x, sr=SR):
    """-> (integrated LUFS with the -70/-10 gates, max momentary LUFS); x mono or (n, ch). A sound shorter than
    400 ms is measured as its energy over 400 ms."""
    x = _2d(x)
    p = np.zeros(len(x))
    for c in range(x.shape[1]):
        p += k_weight(x[:, c], sr) ** 2
    w, hop = int(.4 * sr), int(.1 * sr)
    if len(p) <= w:
        m = np.array([p.sum() / w])
    else:
        c = np.concatenate([[0], np.cumsum(p)])
        idx = np.arange(0, len(p) - w + 1, hop)
        m = (c[idx + w] - c[idx]) / w
    lk = -0.691 + 10 * np.log10(m + 1e-12)
    g = m[lk > -70]
    if not len(g):
        return -70.0, float(lk.max())
    g2 = g[-0.691 + 10 * np.log10(g + 1e-12) > -0.691 + 10 * np.log10(g.mean()) - 10]
    return float(-0.691 + 10 * np.log10((g2 if len(g2) else g).mean())), float(lk.max())


# ---------------------------------------------------------------- ffmpeg EBU R128 (the final word on a mix)
def measure(x, sr=SR):
    """(integrated LUFS, true peak dBTP) of float samples, from ffmpeg's ebur128 meter"""
    x = _2d(x)
    cmd = ['ffmpeg', '-nostats', '-f', 'f32le', '-ac', str(x.shape[1]), '-ar', str(sr), '-i', '-',
           '-af', 'ebur128=peak=true', '-f', 'null', '-']
    s = subprocess.run(cmd, input=np.ascontiguousarray(x, np.float32).tobytes(), capture_output=True).stderr.decode(errors='replace')
    s = s[s.rindex('Summary:'):]
    return float(re.search(r'I:\s+(\S+) LUFS', s).group(1)), float(re.search(r'Peak:\s+(\S+) dBFS', s).group(1))


def measure_file(path):
    """(integrated LUFS, true peak dBTP) of an audio file, from ffmpeg's ebur128 meter"""
    s = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', path, '-af', 'ebur128=peak=true', '-f', 'null', '-'],
                       capture_output=True, text=True, errors='replace').stderr
    s = s[s.rindex('Summary:'):]
    return float(re.search(r'I:\s+(\S+) LUFS', s).group(1)), float(re.search(r'Peak:\s+(\S+) dBFS', s).group(1))


# ---------------------------------------------------------------- true-peak limiter (from tools/voice_prep.py)
def true_peaks(x, blk, sr=SR):
    """peak per block over all channels, 4x oversampled by FFT in overlapping chunks"""
    x = _2d(x)
    out, N, pad = np.zeros(-(-len(x) // blk)), blk * 1024, blk * 8
    for c in range(x.shape[1]):
        xc = x[:, c]
        for a in range(0, len(xc), N):
            lo = max(0, a - pad)
            seg = xc[lo:a + N + pad]
            up = np.abs(np.fft.irfft(np.fft.rfft(seg), 4 * len(seg)) * 4)[4 * (a - lo):4 * (a - lo + min(N, len(xc) - a))]
            p = np.array([q.max() for q in np.array_split(up, -(-len(up) // (4 * blk)))])
            out[a // blk:a // blk + len(p)] = np.maximum(out[a // blk:a // blk + len(p)], p)
    return out


def limit(x, ceil_db=LIMIT_AT, look=5, release=80, sr=SR):
    """look-ahead true-peak limiter (1 ms blocks, `look` ms ahead, `release` ms back up), same gain on every channel;
    returns (signal, max reduction dB)"""
    blk = sr // 1000
    pk = true_peaks(x, blk, sr)
    pk = np.maximum(pk, np.maximum(np.r_[0, pk[:-1]], np.r_[pk[1:], 0]))
    r = np.minimum(1.0, 10 ** (ceil_db / 20) / np.maximum(pk, 1e-12))
    m = np.lib.stride_tricks.sliding_window_view(np.r_[r, np.ones(look)], look + 1).min(axis=1)
    rel, k, g = np.empty_like(m), np.exp(-1.0 / release), 1.0
    for i, v in enumerate(m):                           # down at once, back up slowly
        g = v if v < g else v + (g - v) * k
        rel[i] = g
    a = np.convolve(np.r_[np.ones(look - 1), rel], np.ones(look) / look, mode='valid')
    gs = np.interp(np.arange(len(x)), np.arange(len(a)) * blk + blk / 2, a)
    return (x * gs if x.ndim == 1 else x * gs[:, None]), round(max(0.0, float(-db(a.min()))), 2)


def master(x, target=TARGET_I, ceil_tp=CEIL_TP, ceil=LIMIT_AT, sr=SR, log=None):
    """set the level, limit the peaks, measure, correct; -> (signal, {'I', 'TP', 'gain_db', 'limiter_max_db'})"""
    i0, _ = measure(x, sr)
    g = target - i0 if np.isfinite(i0) else 0.0
    for _ in range(8):
        y, gr = limit(x * 10 ** (g / 20), ceil, sr=sr)
        i1, tp1 = measure(y, sr)
        if log:
            log('master: gain %+.2f dB -> %.2f LUFS, true peak %.2f dBTP, limiter %.2f dB' % (g, i1, tp1, gr))
        if tp1 >= ceil_tp:
            ceil -= 0.3
        elif abs(i1 - target) <= 0.1:
            break
        else:
            g += target - i1
    return y, {'I': round(i1, 2), 'TP': round(tp1, 2), 'gain_db': round(g, 2), 'limiter_max_db': gr}
