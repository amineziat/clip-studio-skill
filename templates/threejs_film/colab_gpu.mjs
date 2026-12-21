// Run via Colab CLI. The operator must independently check allocation and billing.
import { existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

export function stop(reason) {
  console.error('STOP: ' + reason + ' Ask the user before continuing. No rendering fallback.');
  process.exit(2);
}

export function requireColab() {
  if (process.argv.some(x => /^--(software|allow-cpu|serve)(=|$)/.test(x)))
    stop('Software rendering and unverified browser playback are disabled.');
  const env = process.env;
  if (process.platform !== 'linux' || !(env.COLAB_RELEASE_TAG || env.COLAB_BACKEND_VERSION || existsSync('/var/colab')))
    stop('A Google Colab runtime is required.');
  if (env.CLIP_COLAB_FREE_CONFIRMED !== '1') stop('Verify free GPU allocation via Colab CLI first.');
  const gpu = spawnSync('nvidia-smi', ['--query-gpu=name', '--format=csv,noheader'], {encoding: 'utf8'});
  if (gpu.status !== 0 || !gpu.stdout.trim()) stop('No confirmed NVIDIA GPU.');
}

export const gpuArgs = ['--use-angle=vulkan', '--enable-features=Vulkan', '--disable-vulkan-surface',
  '--enable-gpu', '--ignore-gpu-blocklist', '--enable-gpu-rasterization', '--disable-software-rasterizer'];

export function isHardware(renderer) {
  return /nvidia/i.test(renderer) && !/swiftshader|llvmpipe|softpipe|software|basic render/i.test(renderer);
}

// Check a blank context before any film, asset sheet or test scene is loaded.
export async function launchGPU(chromium, options = {}) {
  requireColab();
  const browser = await chromium.launch({channel: 'chromium', ...options, args: [...gpuArgs, ...(options.args || [])]});
  try {
    const probe = await browser.newPage();
    const renderer = await probe.evaluate(() => {
      const gl = document.createElement('canvas').getContext('webgl2');
      const ext = gl?.getExtension('WEBGL_debug_renderer_info');
      return ext && gl.getParameter(ext.UNMASKED_RENDERER_WEBGL);
    });
    if (!isHardware(renderer)) throw new Error('Unverified WebGL GPU. Stop and ask the user.');
    await probe.close();
    return browser;
  } catch (error) {
    await browser.close();
    throw error;
  }
}
