#!/bin/bash
# Prepare a Google Colab GPU runtime (Linux, NVIDIA T4) for templates/threejs_film/render_gpu.mjs.
# Run once per fresh runtime, from anywhere:  bash tools/colab_setup.sh
# Colab ships the NVIDIA driver but not the loader files that let Chromium find it. Without them Chromium
# silently falls back to SwiftShader (the CPU) and render_gpu.mjs stops with "The graphics card is NOT drawing".
set -e
ROOT="$(cd "$(dirname "$0")/.." && pwd)"

NV=$(dirname "$(ls /usr/lib64-nvidia/libEGL_nvidia.so.0 /usr/lib/x86_64-linux-gnu/libEGL_nvidia.so.0 2>/dev/null | head -1)")
[ "$NV" = "." ] && { echo "No NVIDIA driver found. Pick a GPU runtime (Runtime > Change runtime type > T4 GPU)."; exit 1; }

# 1. Vulkan loader entry for the NVIDIA driver (render_gpu.mjs uses ANGLE on Vulkan on Linux).
#    It must name libEGL_nvidia.so.0: on Colab the libGLX_nvidia entry left Chromium off the T4 (fixed 2026-12-16).
mkdir -p /usr/share/vulkan/icd.d
printf '{"file_format_version":"1.0.0","ICD":{"library_path":"%s/libEGL_nvidia.so.0","api_version":"1.3"}}\n' "$NV" > /usr/share/vulkan/icd.d/nvidia_icd.json
# 2. Make the driver libraries visible to every process (Chromium's GPU process included).
echo "$NV" > /etc/ld.so.conf.d/nvidia-colab.conf && ldconfig

# 3. Node packages (Playwright) and its Chromium with system libraries.
cd "$ROOT/templates/threejs_film"
npm install --no-audit --no-fund
npx playwright install --with-deps chromium

# 4. Python packages used by the tools (word timings, images).
pip install -q pillow numpy faster-whisper

command -v ffmpeg >/dev/null || apt-get install -y -qq ffmpeg
echo "Colab ready. Check with: node templates/threejs_film/render_gpu.mjs <episode>/film.json --gpu-info"
