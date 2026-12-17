// LAB set (seating and acting test only, not in the film): a carpet, a back wall, two rows of the real chairs facing +Y.
import { makeKit, PAL } from './kit70.js';
export async function build(THREE, scene, film, ctx) {
  const K = makeKit(THREE, scene, ctx, 5), { F, TM, TEX, room, aimSun, point } = K; K.hideSky();
  room({ x0: -4, x1: 4, y0: -3, y1: 6, h: 3.4, floor: TM(TEX.carpet(), '#ffffff', 1.4), walls: { n: TM(TEX.panels(PAL.walnut), '#ffffff', 1.6), w: TM(TEX.panels(PAL.walnut), '#ffffff', 1.6), e: TM(TEX.panels(PAL.walnut), '#ffffff', 1.6) } });
  for (const x of [-1.6, -.8, 0, .8, 1.6]) { F.chair(x, 1, 180); F.chair(x, 0, 180); }
  aimSun([0, 1, 0], [.4, -.7, .8], 6); point([0, 3, 2.8], '#ffe2b8', 8, 10);
  return { update() {}, anchors: {} };
}
