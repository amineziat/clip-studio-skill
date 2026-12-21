"""Stop optional Blender work unless the free Colab runtime and active device are verified."""
import os
import subprocess


def require_gpu():
    if (os.environ.get("CLIP_COLAB_FREE_CONFIRMED") != "1" or
            not (os.environ.get("COLAB_RELEASE_TAG") or os.environ.get("COLAB_BACKEND_VERSION")
                 or os.path.isdir("/var/colab"))):
        raise RuntimeError("Stop and ask the user. A verified free Colab GPU is required.")
    import gpu
    device = gpu.platform.renderer_get().lower()
    if "nvidia" not in device or "llvmpipe" in device or "software" in device:
        raise RuntimeError("Stop and ask the user. Blender has no verified NVIDIA renderer.")
    subprocess.run(["nvidia-smi", "-L"], stdout=subprocess.DEVNULL, check=True)
