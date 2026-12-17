// HERO LAB (not in the film): the hero objects alone on the office desk, for close-up model checks (DENSITY_RULES step 0).
import { makeKit, PAL } from './kit70.js';
import { makeHeroes } from './hero70.js';
export async function build(THREE, scene, film, ctx) {
  const K = makeKit(THREE, scene, ctx, 5), { F, TM, TEX, room, aimSun, point } = K; K.hideSky();
  room({ x0: -3, x1: 3, y0: -3, y1: 3, h: 3, floor: TM(TEX.carpet(), '#ffffff', 1.4), walls: { n: TM(TEX.panels(PAL.walnut), '#ffffff', 1.6), w: TM(TEX.panels(PAL.walnut), '#ffffff', 1.6), e: TM(TEX.panels(PAL.walnut), '#ffffff', 1.6) } });
  const H = makeHeroes(K, THREE);
  H.tankerDesk(0, .5, 180, 1.6, .8);
  H.namePlate(.25, .22, .765, 0);
  const res = H.fanfoldResume(.55, .3, .765, { edge: .2, drop: .765 });
  const k = (film.places.herolab.state || {}).resume ?? 1; res.set(k);
  aimSun([0, .5, .8], [-.5, -.8, .9], 5); point([0, -1, 2.2], '#ffe2b8', 6, 8); point([1, -.4, 1.2], '#ffffff', 2, 4);
  return { update() {}, anchors: {} };
}
