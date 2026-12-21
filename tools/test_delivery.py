"""Regression tests for the complete preview workflow. No rendering or external services."""
import os
import subprocess
import unittest
from pathlib import Path

import check_delivery as delivery
import gate


class DeliveryTest(unittest.TestCase):
    def setUp(self):
        self.size = delivery.SIZES["preview"]
        self.video = dict(codec_type="video", width=540, height=960, avg_frame_rate="30/1")
        self.audio = dict(codec_type="audio", start_time=0, duration=1)
        self.frames = [dict(best_effort_timestamp_time=i / 30) for i in range(30)]
        self.receipt = dict(film_sha256="plan", width=540, height=960, fps=30, renderer="ANGLE NVIDIA Tesla T4",
                            first=0, last=14, count=15)

    def test_media(self):
        streams = [self.video, self.audio]
        delivery.check_media(streams, self.frames, self.size, 30)
        for invalid in ([self.video], [dict(self.video, width=1080), self.audio],
                        [dict(self.video, avg_frame_rate="12/1"), self.audio],
                        [self.video, dict(self.audio, duration=0.4)]):
            with self.assertRaises(ValueError):
                delivery.check_media(invalid, self.frames, self.size, 30)
        for invalid in (self.frames[:-1], [self.frames[0]] + self.frames[:-1]):
            with self.assertRaises(ValueError):
                delivery.check_media(streams, invalid, self.size, 30)

    def test_source_ranges(self):
        second = dict(self.receipt, first=15, last=29)
        delivery.coverage([second, self.receipt], "plan", self.size, 30)
        for change in (dict(first=16, count=14), dict(last=28, count=14), dict(renderer="SwiftShader"),
                       dict(film_sha256="old"), dict(fps=12), dict(count=12)):
            with self.assertRaises(ValueError):
                delivery.coverage([self.receipt, dict(second, **change)], "plan", self.size, 30)

    def test_step_order(self):
        self.assertEqual([gate.BY_N[str(i)]["id"] for i in range(11, 16)],
                         ["polish", "sound", "grade", "review", "final"])
        for step in ("09", "10"):
            self.assertFalse(any(c["kind"] == "approval" for c in gate.BY_N[step]["checks"]))
        self.assertIn("preview", [c.get("key") for c in gate.BY_N["14"]["checks"] if c["kind"] == "approval"])

    def test_renderer_stops_before_opening_plan(self):
        kit = Path(gate.ROOT) / "templates/threejs_film"
        for entry in ("render.mjs", "render_gpu.mjs"):
            for args in ([], ["--allow-cpu"], ["--software"], ["--step", "2"], ["--serve"]):
                run = subprocess.run(["node", str(kit / entry), "missing.json", *args],
                                     text=True, capture_output=True, env={"PATH": os.environ["PATH"]})
                self.assertEqual(run.returncode, 2, run.stderr)
                self.assertIn("STOP:", run.stderr)


if __name__ == "__main__":
    unittest.main()
