// SET P5 CLASSROOM (expert-nonsense, rough board 2026-12-17): a school classroom the next morning. Origin x 300. Room x 296..304, y 0..8, ceiling 3.2.
// Tall windows on the WEST wall: light E, clear morning daylight #fff4dc from screen left, beams with chalk dust. Green chalkboard on the north wall,
// teacher's desk with an apple and a globe, wooden school desks in three rows facing the board, the same TV cart at the front (faces -Y).
import { makeDetail } from './detail70.js';
import { makeKit, drawTV, PAL } from './kit70.js';
import { dressClass } from './dress70.js';
export const CLASS = { O: 300, tv: [301.4, 6.4], rows: [4.9, 3.7, 2.5], seats: [297.6, 298.9, 301.1, 302.4] };

export async function build(THREE, scene, film, ctx) {
  const pl = ctx.place || {}, K = makeKit(THREE, scene, ctx, 51), { box, bar, cyl, F, M, TEX, TM, V, decal, sign, room, point } = K, O = CLASS.O;
  K.hideSky();
  makeDetail(K, THREE).tileCeiling({ name: 'class', x0: O - 4, x1: O + 4, y0: 0, y1: 8, h: 3.2, tone: '#efe8d4', troffers: [], seed: 51 });   // the ceiling's real parts (density gates: the top third)
  room({ x0: O - 4, x1: O + 4, y0: 0, y1: 8, h: 3.2, floor: TM(TEX.wood('#b98a52'), '#ffffff', .9), walls: { all: TM(TEX.plaster('#efe2b8'), '#ffffff', 2) }, ceil: TM(TEX.plaster('#f6f0e0'), '#ffffff', 2) });
  // windows west: wall in pieces around three tall windows
  scene.remove(scene.getObjectByName('wall_w')); const wp = TM(TEX.plaster('#efe2b8'), '#ffffff', 2);
  box(O - 4.12, O - 4, 0, 8, 0, .9, wp, 'wall_w_low', 'plaster', scene, false); box(O - 4.12, O - 4, 0, 8, 2.7, 3.2, wp, 'wall_w_top', 'plaster', scene, false);
  for (const y of [0, 2.3, 4.6, 6.9]) box(O - 4.12, O - 4, y, y + .7, .9, 2.7, wp, 'wall_w_pier', 'plaster', scene, false);
  for (const y of [.7, 3.0, 5.3]) { const g = K.grp(O - 4.06, y + .8, .9, 90, 'window_frame'); box(-.8, .8, -.03, .03, 0, .05, ctx.toon(PAL.cream), 'win_sill', 'wood', g, false); box(-.02, .02, -.03, .03, 0, 1.8, ctx.toon(PAL.cream), 'win_mullion', 'wood', g, false); box(-.8, .8, -.03, .03, .88, .92, ctx.toon(PAL.cream), 'win_transom', 'wood', g, false); }
  { const sky = K.cnv(256, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#8fc4f0'); gr.addColorStop(1, '#fff4dc'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#6e9a4a'; for (let i = 0; i < 10; i++) { g.beginPath(); g.arc(i * 28, h * .9, 26, 0, 7); g.fill(); } }, false);
    const m = K.add(new THREE.PlaneGeometry(9, 3), K.basic('#ffffff', { map: sky, toneMapped: false }), 'window_sky', 'lamp', V(O - 4.8, 4, 1.8), scene, false); m.rotation.y = Math.PI / 2; }
  // chalkboard north wall + teacher desk + globe + apple
  F.wallBoard(O, 7.98, 1.75, 0, 3.6, 1.2, (g, w, h, C) => { C.text(g, 'Tuesday', 70, 90, 70); C.text(g, 'Staff training 9:00', 70, 200, 80); C.line(g, [[70, 260], [900, 260]], 5); C.text(g, '1.  Film', 90, 360, 66); C.text(g, '2.  Survey', 90, 460, 66); });
  { const g = K.grp(O - 2.2, 6.6, 0, 0, 'teacher_desk'); box(-.7, .7, -.35, .35, .72, .76, M.walnut, 'tdesk_top', 'wood', g); box(-.7, .7, -.35, -.31, .1, .72, M.walnutL, 'tdesk_front', 'wood', g); for (const sx of [-1, 1]) box(sx * .7 - .03, sx * .7 + .03, -.35, .35, 0, .72, M.walnutL, 'tdesk_side', 'wood', g);
    K.add(new THREE.SphereGeometry(.05, 14, 10), ctx.toon('#c8322c'.replace('#c8322c', '#7aa83a')), 'apple', 'plaster', V(.35, -.1, .81), g); F.books(-.4, .05, .76, 0, 6, g);
    cyl(.05, .1, .76, .8, .08, M.brass, 'globe_base', 'metal', g); K.add(new THREE.SphereGeometry(.17, 20, 14), ctx.toon('#5fa0c8'), 'globe', 'plaster', V(.05, .1, 1.0), g); }
  // school desks in rows
  for (const y of CLASS.rows) for (const x of CLASS.seats) F.chair(x, y, 180, PAL.orange);
  const tv = F.tvCart(CLASS.tv[0], CLASS.tv[1], 0, { scale: 1.15 });
  // posters, clock, plant, flag of nothing
  const pos = (t, c) => sign(t, 256, 340, { bg: c, ink: PAL.ink, px: 48 }); F.frame(O + 3.2, 7.97, 1.9, 0, .5, .66, pos(['READ!'], PAL.mustard)); F.frame(O + 2.4, 7.97, 1.9, 0, .5, .66, pos(['2+2'], PAL.teal));
  F.clock(O + 3.97, 4, 2.4, -90, .2); F.plant(O + 3.4, .6, 0, 1.2); F.plant(O - 3.4, 7.4, 0, 1.0);
  dressClass(K, THREE, ctx, film, CLASS);
  // light: daylight from the west windows + beams + a soft room fill
  K.aimSun([O, 4, .5], [-7, 1.5, 4], 9, 3.0, '#fff4dc'); point([O + 1, 3, 2.8], '#fff0d6', 5, 12, false, 'room_fill'); point([O, 6, 2.6], '#fff6e6', 4, 10, false, 'board_fill');
  for (const y of [1.5, 3.8, 6.1]) F.cone([O - 4.3, y, 2.4], [O - 1.2, y + .3, 0], .8, '#fff4dc', .045, 'window_beam');
  const stateAt = K.states(pl, {}); const update = (f, t) => { tv.draw((g, w, h) => drawTV(g, w, h, 'lecture', t)); }; update(0, 0);
  return { update, anchors: { tv: tv.centre, board: [O, 7.9, 1.75] } };
}
