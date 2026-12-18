// SET P4 TAPE ROOM (expert-nonsense; rebuilt 2026-12-17, CB: "no details"). A 1970 university AV room at night. Origin x 200. Room x 197..203, y 0..6.4, ceiling 2.8.
// The whole room (shell, window and night view, TV on its AV cart, the video deck with turning reels, 16mm projector, shelving, coffee station,
// cork board, door, folding chairs, clutter, air life) is built in taperoom_detail.js; see taperoom_DRESSING.md. This file keeps the exported
// anchors and the lights. Light D: blue TV glow #9fc8ff on faces, the rest deep readable blue night, a cool moon through the west blinds.
import { makeKit, drawTV, loadFeed } from './kit70.js';
import { dressTapeRoom } from './taperoom_detail.js';
export const TAPE = { O: 200, tv: [200, 5.3], recorder: [201.15, 5.25], rows: [3.7, 2.6], seats: [198.3, 199.1, 199.9, 200.7] };   // CB 2026-12-18: the empty end chairs (x 201.5) stood between the lens and the complainer: their bars crossed his coat

export async function build(THREE, scene, film, ctx) {
  const pl = ctx.place || {}, K = makeKit(THREE, scene, ctx, 41), { F, point } = K, O = TAPE.O, R = TAPE.recorder;
  K.hideSky();
  const S = dressTapeRoom(K, THREE, ctx, film, TAPE), tv = S.tv;
  // light: the TV glow (blue key), a dim cool night fill, the deck's warm VU lamps, the moon through the west window (walls and ceiling cast)
  const glow = point([TAPE.tv[0], TAPE.tv[1] - .6, 1.25], '#9fc8ff', 7, 7, false, 'tv_glow');
  point([O, 1.0, 2.4], '#6a7ab8', 3.2, 9, false, 'night_fill'); point([198.6, 2.2, 2.3], '#7080c0', 2.6, 5, false, 'night_fill_w'); point([201.1, 4.95, .9], '#ffb35a', .6, 2.2, false, 'recorder_lamp');
  F.glow([TAPE.tv[0] - .07, TAPE.tv[1] - .3, 1.24], .5, '#9fc8ff', .07);
  K.aimSun([O, 3, 0], [-6, -2, 6], 6, .5, '#8aa0e0');
  const stateAt = K.states(pl, { big: 0 });
  const FEED = await loadFeed('lecture', 27), FEED_T0 = .6;   // real frames of the film on the screen (kit70 loadFeed)
  const update = (f, t) => { const s = stateAt(f); tv.draw((g, w, h) => drawTV(g, w, h, 'lecture', t + FEED_T0, { feed: FEED, big: s.big > .5 })); S.update(f, t); glow.intensity = 7 + Math.sin(t * 9) * .6 + Math.sin(t * 23) * .3; };
  update(0, 0);
  return { update, anchors: { tv: tv.centre.map((v, i) => i === 1 ? v - .26 : v), screen: [TAPE.tv[0] - .07, TAPE.tv[1] - .27, 1.24], recorder: [R[0], R[1] - .1, 1.1] } };
}
