"""Check a finished export against the film plan, GPU range receipts and decoded media."""
import argparse
import hashlib
import json
import math
import re
import subprocess
import sys
from fractions import Fraction
from pathlib import Path

import film_plan

SIZES = {"preview": (540, 960), "final": (1080, 1920)}


def require(condition, message):
    if not condition:
        raise ValueError(message)


def coverage(records, digest, size, frames):
    """All ranges are inclusive. Ignore stale receipts from earlier versions."""
    covered = set()
    for row in records:
        if row.get("film_sha256") != digest:
            continue
        first, last = row["first"], row["last"]
        renderer = row["renderer"].lower()
        require("nvidia" in renderer and not re.search("swiftshader|llvmpipe|softpipe|software|basic render", renderer),
                "unverified renderer")
        require((row["width"], row["height"]) == size and row["fps"] == 30, "incorrect source size or fps")
        require(0 <= first <= last < frames and row["count"] == last - first + 1, "invalid source range")
        covered.update(range(first, last + 1))
    for index in range(frames):
        require(index in covered, f"missing GPU render receipt for frame {index}")


def check_media(streams, decoded, size, count):
    video = next((s for s in streams if s["codec_type"] == "video"), None)
    audio = next((s for s in streams if s["codec_type"] == "audio"), None)
    require(video and (video["width"], video["height"]) == size, f"expected {size[0]}×{size[1]}")
    require(Fraction(video["avg_frame_rate"]) == 30, "expected 30 fps")
    require(len(decoded) == count, f"decoded {len(decoded)} frames, expected {count}")
    for index, frame in enumerate(decoded):
        pts = float(frame["best_effort_timestamp_time"])
        require(abs(pts - index / 30) <= 0.001, f"incorrect timestamp at frame {index}")
    require(audio, "missing audio stream")
    require(abs(float(audio["start_time"])) <= 1 / 30 and
            math.isclose(float(audio["duration"]), count / 30, abs_tol=1 / 30),
            "audio must span the complete film")


def probe(path, *options):
    result = subprocess.run(["ffprobe", "-v", "error", "-of", "json", *options, str(path)],
                            capture_output=True, text=True, check=True)
    require(not result.stderr.strip(), result.stderr.strip())
    return json.loads(result.stdout)


def validate(ep, version):
    size = SIZES[version]
    path = ep / "film.json"
    plan = film_plan.load(path)
    count = plan["_end"]
    require(plan["fps"] == 30 and count > 0, "plan must be at 30 fps with a positive length")
    records = ep / "out" / "render_receipts" / f"{size[0]}x{size[1]}"
    coverage((json.loads(p.read_bytes()) for p in records.glob("*.json")),
             hashlib.sha256(path.read_bytes()).hexdigest(), size, count)
    movie = ep / (version + ".mp4")
    streams = probe(movie, "-show_streams")["streams"]
    frames = probe(movie, "-select_streams", "v:0", "-show_frames",
                   "-show_entries", "frame=best_effort_timestamp_time")["frames"]
    check_media(streams, frames, size, count)
    print(f"PASS {movie.name}, {size[0]}×{size[1]}, {count} frames at 30 fps, full audio and GPU coverage")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("episode", type=Path)
    parser.add_argument("version", choices=SIZES)
    args = parser.parse_args()
    try:
        validate(args.episode, args.version)
    except (OSError, ValueError, KeyError, TypeError, ZeroDivisionError, subprocess.CalledProcessError) as error:
        sys.exit(f"FAIL {error}")
