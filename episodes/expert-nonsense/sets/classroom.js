// SET P5 CLASSROOM (expert-nonsense): a 1970 university classroom the next morning (EDUC 214, Tuesday May 12, 1970). Origin x 300. Room x 296..304,
// y 0..8, ceiling 3.2. Tall double-hung windows on the WEST wall: light E, clear morning daylight #fff4dc from screen left, beams with chalk dust.
// Slate board on the north wall, the teacher's desk front-left, school desks in three rows facing the board, the A-V TV cart at the front (faces -Y).
// 2026-12-17 rebuild (CB: "no details"): every part of the dressing lives in classroom_detail.js (real parts, story lettering, motion); this file
// keeps the shell, the TV, the light and the exported anchors. Seats / rows / TV positions are unchanged (the film build seats the cast on them).
import { makeDetail } from './detail70.js';
import { makeKit, drawTV, loadFeed } from './kit70.js';
import { buildClassDetail, classSurfaces } from './classroom_detail.js';
export const CLASS = { O: 300, tv: [301.4, 6.4], rows: [4.9, 3.7, 2.5], seats: [297.6, 298.9, 301.1, 302.4] };

export async function build(THREE, scene, film, ctx) {
  const pl = ctx.place || {}, K = makeKit(THREE, scene, ctx, 51), { F, room, point } = K, O = CLASS.O;
  K.hideSky();
  makeDetail(K, THREE).tileCeiling({ name: 'class', x0: O - 4, x1: O + 4, y0: 0, y1: 8, h: 3.2, tone: '#efe8d4', troffers: [], seed: 51 });   // acoustic tile, T-bar, sprinklers, detectors, grilles, conduit
  const S = classSurfaces(K);
  room({ x0: O - 4, x1: O + 4, y0: 0, y1: 8, h: 3.2, floor: S.floor, walls: { all: S.wall }, ceil: K.TM(K.TEX.plaster('#f6f0e0'), '#ffffff', 2) });
  const tv = F.tvCart(CLASS.tv[0], CLASS.tv[1], 0, { scale: 1.15 });
  const det = buildClassDetail(K, THREE, ctx, film, CLASS, S);
  // light: daylight from the west windows + beams + a soft room fill
  K.aimSun([O, 4, .5], [-7, 1.5, 4], 9, 3.0, '#fff4dc'); point([O + 1, 3, 2.8], '#fff0d6', 5, 12, false, 'room_fill'); point([O, 6, 2.6], '#fff6e6', 4, 10, false, 'board_fill');
  for (const y of [1.5, 3.8, 6.1]) F.cone([O - 4.3, y, 2.4], [O - 1.2, y + .3, 0], .8, '#fff4dc', .045, 'window_beam');
  const FEED = await loadFeed('lecture', 27), FEED_T0 = .6;   // real frames of the film on the screen (kit70 loadFeed)
  const update = (f, t) => { tv.draw((g, w, h) => drawTV(g, w, h, 'lecture', t + FEED_T0, { feed: FEED })); det.update(f, t); }; update(0, 0);
  return { update, anchors: { tv: tv.centre, board: [O, 7.9, 1.75] } };
}
