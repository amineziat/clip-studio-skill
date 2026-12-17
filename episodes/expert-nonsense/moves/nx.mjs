// nx.mjs: EPISODE MOVES of "The Expert Who Said Nothing" (CB_RULES s5: every action is a move, drawn new on every frame, STUDIO MOTION).
// Played by the kit's motion-library bridge as  pose "m:nx/<move>.<view>.<var>.<dur>"  (film.json "tween": { "ones": true }).
//   move  = an acting beat below (listen, laugh, clap_rise, handup, think, conduct ...)
//   view  = f front | b back | q three-quarter | s side   (picked by build_film.py from where the camera stands against the chair / the body)
//   var   = 0..9: this character's own timing and size (reaction delays differ by 2-8 f, amplitudes by +-15 %), so a crowd never moves as one
//   dur   = frames until the next act of this character: the move ends back ON its base pose by then (no jump into the next move)
// Every beat is an action sequence: NOTICE, READ, ANTICIPATE (counter-move), STRIKE on the snap curve (about 70 % in 5 f), IMPACT dip, SETTLE ring,
// then DEAD STILL (a track holds its last value; only blinks live in a hold). Hands travel on arcs (bow), never straight, never linear.
// Seated hips sit ON the 3D seat: SEAT_H metres, the same number every chair builder in sets/kit70.js uses (ch.k = metres per rig px of this card).
import KEYS from './nx_keys.mjs';
export const SEAT_H = 0.44;
const G = 1010, sin = Math.sin, cos = Math.cos, PI = Math.PI, INK = '#2a1a1f';
// ---------- studio timing ----------
const SN = [0, .05, .16, .31, .48, .66, .79, .88, .93, .96, .98, .99, 1];   // snap table: slow out of the hold, 66 % after 5/12, long soft arrival
const snap = (f, n = 12) => { if (f <= 0) return 0; const u = f * 12 / n; if (u >= 12) return 1; const i = Math.floor(u); return SN[i] + (SN[i + 1] - SN[i]) * (u - i); };
const soft = (f, n) => { if (f <= 0) return 0; if (f >= n) return 1; const u = f / n; return u * u * (3 - 2 * u); };   // a slow sink (relaxing, dozing): ease in-out, still never linear
// track: [[f0, value, n, kind]] -> from f0 the value travels to `value` over n frames (snap or soft), then holds dead still
function tr(keys, f) { let v = keys[0][1]; for (let i = 1; i < keys.length; i++) { const [f0, to, n = 12, kind] = keys[i]; if (f <= f0) break; const u = kind === 'soft' ? soft(f - f0, n) : snap(f - f0, n); v = Array.isArray(to) ? v.map((a, j) => a + (to[j] - a) * u) : v + (to - v) * u; } return v; }
const dip = (f, f0, amp = 8, n = 4) => f > f0 && f < f0 + n ? amp * sin(PI * (f - f0) / n) : 0;                  // impact: down and back in n frames
const ring = (f, f0, amp, n = 12) => f > f0 && f < f0 + n ? amp * Math.exp(-(f - f0) / 3.2) * sin((f - f0) * 2.1) : 0;   // settle after a contact
const add2 = (a, b) => [a[0] + b[0], a[1] + b[1]];
// variation per character: a small seeded table
const VR = v => { let s = 1 + v * 7919; const r = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; return { d: Math.round(r() * 6), a: .87 + r() * .26, b: r(), c: r() }; };

// ---------- the body ----------
// landmarks of THIS character in move px (y down, ground 1010), body-local (they ride with the body's y and lean)
function LM(ch) {
  const shx = ch.sh[0], shy = ch.sh[1], hr = 100 * ch.K, W = ch.handX ?? 120;
  return { shx, shy, hr, W, hy: ch.hy, bot: ch.bodyBot, top: ch.bodyTop, chin: ch.hy + hr * .72, chest: shy + 95, belly: (shy + ch.bodyBot) / 2 + 30, armL: ch.armL };
}
const seatDrop = ch => Math.max(0, Math.round(G + 8 - SEAT_H / ch.k - ch.bodyBot));      // body bottom 8 px into the cushion, never through it
// hands of the seated body at rest: fists on the thighs (front), at the sides of the lap (back), on the knee (side)
const lapF = (L, s) => [s * (L.W * .52), L.bot + 6];
// one pose object for the bridge from a body state b (all lengths in move px)
function out(view, b, ch, extra = {}) {
  const P = { view: view === 'q' ? '34' : view === 'b' ? 'back' : view === 's' ? 'side' : 'front', dir: 1, x: b.x || 0, y: b.y || 0, rot: b.rot || 0, head: b.head || 0,
    shrug: b.shrug || 0, feet: b.feet, hands: b.hands.map(h => h && { lx: h[0], ly: h[1], bow: h[2] ?? .55, over: !!h.over, behind: !!h.behind }), ...extra };
  // a hand raised into the head's circle (side, 3/4, front alike) would vanish under the big head: it is drawn over it (Rick: the fist in front of the face)
  { const L = LM(ch), cx = view === 's' ? 30 : view === 'q' ? 16 : 0; P.hands.forEach(h => { if (h && !h.behind && h.ly < L.chin + 10 && Math.hypot(h.lx - cx, h.ly - L.hy) < L.hr * 1.15) h.over = true; }); }
  if (b.held) P.held = b.held.map(e => e.hand != null && P.hands[e.hand] && P.hands[e.hand].over ? { ...e, over: true } : e);
  if (b.legW) P.legW = b.legW; if (b.farArmFront) P.farArmFront = true; if (b.legsBehind) P.legsBehind = true; return P;
}
const H = (x, y, bow = .55, o = {}) => Object.assign([x, y, bow], o);
// legs: seated front = feet planted a little apart, shins down, thighs toward the lens (knees forward); seated side = thighs level forward, shins down
// the viewer on the deep sofa (cushion top .53, not a chair's .44; his card stands .09 higher): knees wide and bent toward the lens, shins down
// to the FLOOR in front of the couch (the feet reach .09 below his card's ground line), a classic sitting pose
const feetSofa = ch => { const dn = -Math.round(.09 / ch.k); return [{ x: -92, kneeK: .9, lift: dn }, { x: 90, kneeK: .9, lift: dn }]; };   // CB 2026-12-17 approved: knees bent out, feet on the floor in front of the couch
const feetSitF = (kick = 0, spread = 0) => [{ x: -64 - spread, kneeK: .25, lift: kick }, { x: 62 + spread, kneeK: .25, lift: kick * .7 }];
const feetStandF = (w = 0) => [{ x: -40 - w }, { x: 38 + w }];
const feetSitS = (ch, m = 1) => [{ x: 118, thigh: 4, mix: m }, { x: 156, thigh: 0, mix: m }];
const feetStandS = (a = 0) => [{ x: -22 - a }, { x: 22 + a }];

// ---------- drawn small props (the big ones are 3D held3d models of the sets) ----------
const pad = (x, y, ang = 0) => `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${ang.toFixed(1)})"><rect x="-58" y="-34" width="116" height="78" rx="6" fill="#f2e6c8" stroke="${INK}" stroke-width="9"/><path d="M-40,-12 H40 M-40,6 H30 M-40,24 H36" stroke="#9aa6b0" stroke-width="5"/><rect x="-58" y="-40" width="116" height="14" rx="5" fill="#8a5a36" stroke="${INK}" stroke-width="8"/></g>`;
const penS = (x, y, ang = -60) => `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${ang.toFixed(1)})"><path d="M0,0 L74,0" stroke="${INK}" stroke-width="16" stroke-linecap="round"/><path d="M6,0 L64,0" stroke="#2f8f95" stroke-width="8" stroke-linecap="round"/></g>`;
const thumb = (x, y) => `<path d="M${x.toFixed(1)},${(y - 8).toFixed(1)} L${x.toFixed(1)},${(y - 50).toFixed(1)}" stroke="${INK}" stroke-width="22" stroke-linecap="round"/>`;
const finger = (x, y, ang = -90) => `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${(ang + 90).toFixed(1)})"><path d="M0,-6 L0,-52" stroke="${INK}" stroke-width="18" stroke-linecap="round"/></g>`;
const chalkS = (x, y) => `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(-30)"><rect x="-6" y="-38" width="14" height="40" rx="5" fill="#f6f3ea" stroke="${INK}" stroke-width="6"/></g>`;
const pipe = (x, y, ang = 0) => `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${ang.toFixed(1)})"><path d="M0,0 L70,0" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M62,-26 h36 v34 a18,18 0 0 1 -36,0 Z" fill="#5a3418" stroke="${INK}" stroke-width="9"/></g>`;
// GAME MATH, the one thin magazine (CB 2026-12-17 'the book of math games looks bad'): a 1970 newsstand cover, 150 x 200 card px.
// Masthead on a red band, issue line, a drawn cover picture (a game board with dice and a probability curve), two cover lines,
// a price corner and a curled page edge. turn (0..1) spins it about its long axis: at 1 it is edge-on, a single line (so thin!).
const mag = (x, y, ang = 0, open = 0, turn = 0) => { const sx = Math.max(.06, Math.abs(Math.cos(turn * Math.PI / 2))), cells = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) if ((r + c) % 2) cells.push(`<rect x="${-46 + c * 23}" y="${-12 + r * 15}" width="23" height="15" fill="#2a4a3a"/>`);
  return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${ang.toFixed(1)}) scale(${sx.toFixed(3)},1)">`
  + `<rect x="-75" y="-100" width="150" height="200" rx="5" fill="#f7f1e1" stroke="${INK}" stroke-width="8"/>`
  + `<rect x="-71" y="-96" width="142" height="44" fill="#c8322c"/>`
  + `<text x="0" y="-62" font-size="34" font-weight="900" text-anchor="middle" fill="#f7f1e1" font-family="DejaVu Serif" textLength="128" lengthAdjust="spacingAndGlyphs">GAME MATH</text>`
  + `<text x="-68" y="-40" font-size="10" font-weight="bold" fill="${INK}" font-family="DejaVu Sans">No. 1</text><text x="68" y="-40" font-size="10" font-weight="bold" text-anchor="end" fill="${INK}" font-family="DejaVu Sans">MARCH 1970</text>`
  + `<rect x="-58" y="-30" width="116" height="84" rx="3" fill="#e8c86a" stroke="${INK}" stroke-width="4"/>`
  + `<rect x="-46" y="-12" width="92" height="60" fill="#f7f1e1" stroke="${INK}" stroke-width="3"/>` + cells.join('')
  + `<path d="M-50 -16 C -30 -40, -10 -40, 0 -24 S 30 -8, 52 -28" fill="none" stroke="#2f8f95" stroke-width="4"/>`
  + `<g transform="translate(30,30) rotate(-14)"><rect x="-11" y="-11" width="22" height="22" rx="4" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="-5" cy="-5" r="2.6" fill="${INK}"/><circle cx="5" cy="5" r="2.6" fill="${INK}"/><circle cx="0" cy="0" r="2.6" fill="${INK}"/></g>`
  + `<g transform="translate(-28,36) rotate(10)"><rect x="-9" y="-9" width="18" height="18" rx="3" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="0" cy="0" r="2.4" fill="#c8322c"/></g>`
  + `<text x="0" y="72" font-size="13" font-weight="900" text-anchor="middle" fill="${INK}" font-family="DejaVu Sans" textLength="128" lengthAdjust="spacingAndGlyphs">WHY YOU ALWAYS LOSE</text>`
  + `<text x="0" y="88" font-size="10" font-weight="bold" text-anchor="middle" fill="#c8322c" font-family="DejaVu Sans" textLength="110" lengthAdjust="spacingAndGlyphs">THE THEORY OF PLAY, p. 1</text>`
  + `<path d="M48 -98 L71 -98 L71 -76 Z" fill="#2f8f95"/><text x="64" y="-84" font-size="8" font-weight="bold" text-anchor="middle" fill="#f7f1e1" font-family="DejaVu Sans">35c</text>`
  + `<path d="M75 76 L52 100 L75 100 Z" fill="#d8cfb4" stroke="${INK}" stroke-width="4"/></g>`; };

// ================= SEATED ACTING (hall, tape room, classroom) =================
// every seated move: base = the chair-sit, hands on the thighs; d = frames it has; it returns to base by d (when d allows)
function seatBase(ch, L, view) { const D = seatDrop(ch); return { y: D, rot: 0, head: 0, shrug: 0, feet: view === 's' ? feetSitS(ch) : feetSitF(), hands: view === 's' ? [H(150, L.bot - 30, .5), H(170, L.bot - 20, .5)] : [H(...lapF(L, -1)), H(...lapF(L, 1))] }; }
function seatOut(view, b, ch) {
  if (view === 'b') b.hands = b.hands.map(h => h && Object.assign([...h], { behind: h[1] > (LM(ch).shy - 40) }));   // back view: hands in front of the body are hidden behind it
  if (view === 's') b.x = (b.x || 0) - 52;   // side: the hips sit back over the seat, the feet forward
  return out(view, b, ch);
}
// the end of a move: everything travels home over 10 f, starting at d-10 (only when d leaves room)
const home = (d, f, n = 10) => d > n + 6 ? snap(f - (d - n), n) : 0;
const mixB = (a, b, u) => { if (u <= 0) return a; const m = (x, y) => Array.isArray(x) ? x.map((q, i) => typeof q === 'number' ? q + (y[i] - q) * u : q) : typeof x === 'number' ? x + (y - x) * u : x;
  const r = { ...a }; for (const k of ['y', 'rot', 'head', 'x']) r[k] = m(a[k] || 0, b[k] || 0); r.shrug = m(a.shrug || 0, b.shrug || 0);
  r.hands = a.hands.map((h, i) => h && b.hands[i] ? Object.assign(m(h, b.hands[i]), { over: h.over, behind: h.behind }) : h); r.feet = a.feet.map((ft, i) => { const q = b.feet[i]; const o = { ...ft }; for (const k of Object.keys(q)) if (typeof q[k] === 'number') o[k] = (ft[k] ?? q[k]) + (q[k] - (ft[k] ?? q[k])) * u; return o; }); return r; };

const SEATED = {
  // LISTEN: settles into the seat (a tiny weight shift), then dead still; one slow nod of agreement later in the hold
  listen(f, ch, L, B, V, d) { const n0 = 26 + V.d * 4; return { ...B, y: B.y + tr([[0, 0], [2 + V.d, 4, 6], [8 + V.d, 0, 10]], f) + dip(f, n0, 7 * V.a, 7) + dip(f, n0 + 9, 4 * V.a, 6), shrug: tr([[0, 0], [2 + V.d, 4, 6], [10 + V.d, 0, 12]], f) }; },
  // LEAN IN: notice (head tilt), counter (sits up), then sinks forward and down, shoulders up, hands slide to the knees: hooked
  lean(f, ch, L, B, V, d) { const s = V.d, k = tr([[0, 0], [6 + s, -.35, 5], [11 + s, 1, 12]], f), hd = tr([[0, 0], [2 + s, 5 * (V.b > .5 ? 1 : -1), 6], [12 + s, 3 * (V.b > .5 ? 1 : -1), 10]], f);
    return { ...B, y: B.y + 16 * k * V.a, shrug: 14 * k, head: hd, hands: [H(-L.W * .42 + 10 * k, L.bot + 18 * k), H(L.W * .42 - 10 * k, L.bot + 18 * k)] }; },
  // TV LEAN (the viewer on his couch, side): leans in toward the TV on the snap, elbows to knees, chin forward, a dreamy sway, then still
  tvlean(f, ch, L, B, V, d) { const k = tr([[0, 0], [3, -.2, 5], [8, 1, 14, 'soft']], f), sw = f > 24 ? 2.5 * sin((f - 24) * PI / 34) : 0;
    return { ...B, feet: feetSofa(ch), y: B.y + 14 * k, rot: 16 * k + sw, head: 8 * k, shrug: 6 * k, hands: [H(B.hands[0][0] - 20 * k, B.hands[0][1] - 10 * k, .5), H(B.hands[1][0] - 10 * k, B.hands[1][1] - 18 * k, .5)] }; },
  // (tvlean / tvfork: the viewer on the sofa front edge, a sitting pose with bent knees and his feet on the floor: feetSofa; the card is lens-pulled, film.json lens_pull)
  // TV FORK (the viewer, seated): lifts his fork to his mouth, bites air on the snap, looks at the empty fork, sags back into the couch
  // fork arm drawn OVER the body (CB 2026-12-17): in the 3/4 view hand 1 is the far arm and was drawn behind the body, so the fist floated with no arm
  tvfork(f, ch, L, B, V, d) { const k = tr([[0, 0], [2, -.15, 4], [6, 1, 8]], f), bite = dip(f, 14, 1, 6), look = tr([[0, 0], [24, 1, 8]], f), sag = tr([[0, 0], [36, 1, 20, 'soft']], f);
    return { ...B, feet: feetSofa(ch), y: B.y + 10 * sag, rot: 8 * k - 6 * look - 6 * sag, head: -5 * bite + 6 * look + 10 * sag, shrug: -10 * sag, hands: [B.hands[0], H(B.hands[1][0] + (60 - 20 * look - B.hands[1][0]) * k, B.hands[1][1] + (L.chin - 10 + 40 * look + 50 * sag - B.hands[1][1]) * k, .6, { over: true })], held: [{ hand: 1, obj: 'fork' }] }; },
  // NOD: two nods on the beat, the second smaller, then still (agreement while listening)
  nod(f, ch, L, B, V, d) { const s = V.d; return { ...B, y: B.y + dip(f, 4 + s, 10 * V.a, 7) + dip(f, 12 + s, 6 * V.a, 6), head: tr([[0, 0], [2 + s, 3, 6], [20 + s, 0, 10]], f), shrug: dip(f, 4 + s, 5, 7) }; },
  // THINK: notices, the near hand travels on an arc up to the chin, head tilts, two slow strokes of the chin, then holds the thought (dead still)
  think(f, ch, L, B, V, d) { const s = V.d, side = V.b > .5 ? 1 : -1, i = side > 0 ? 1 : 0, u = tr([[0, 0], [4 + s, 1, 12]], f), rub = f > 18 + s && f < 42 + s ? 8 * sin((f - 18 - s) * PI / 12) : 0;
    const hands = B.hands.slice(); hands[i] = H(B.hands[i][0] + (side * 28 - B.hands[i][0]) * u, B.hands[i][1] + (L.chin + 6 + rub - B.hands[i][1]) * u, .9 - .3 * u, { over: true });
    hands[1 - i] = H(-side * 22 + (B.hands[1 - i][0] + side * 22) * (1 - u), B.hands[1 - i][1] + (L.chest + 60 - B.hands[1 - i][1]) * u, .8);   // the other arm crosses under: elbow support
    return { ...B, head: tr([[0, 0], [2 + s, -side * 3, 5], [8 + s, side * 8 * V.a, 12]], f), shrug: 6 * u, hands }; },
  // WOW: deeply impressed: a small recoil (sits back and up), mouth hand rises halfway, then hand to the chest, holds, slow melt back
  wow(f, ch, L, B, V, d) { const s = V.d, r = tr([[0, 0], [2 + s, -1, 5], [16 + s, -.4, 14, 'soft']], f), hh = tr([[0, 0], [3 + s, 1, 9]], f);
    const hands = B.hands.slice(); hands[1] = H(B.hands[1][0] + (14 - B.hands[1][0]) * hh, B.hands[1][1] + (L.chest - 10 - B.hands[1][1]) * hh, .9, { over: true });
    return { ...B, y: B.y + 12 * r, shrug: -10 * r, head: tr([[0, 0], [2 + s, -4, 5], [20 + s, 2, 14]], f), hands }; },
  // LAUGH: breath in (shoulders up), bursts: the body bounces every 4 f and dies out, one fist slaps the knee on the 3rd bounce, the other on the belly
  laugh(f, ch, L, B, V, d) { const s = V.d, a = V.a, t = f - 5 - s, pre = tr([[0, 0], [s, 1, 5], [5 + s, 0, 4]], f), on = t > 0 ? Math.exp(-t / 30) : 0, bounce = t > 0 ? Math.abs(sin(t * PI / 4)) * 22 * a * on : 0;
    const grab = tr([[0, 0], [4 + s, 1, 7]], f) - home(d, f, 12), sl = V.b > .5 ? 1 : 0, sg = sl ? 1 : -1, lift = tr([[0, 0], [18 + s, 1, 6], [24 + s, 0, 4]], f), hands = B.hands.slice();
    const belly = i => [(i ? 1 : -1) * L.W * .38, L.belly + 10];
    hands[1 - sl] = H(B.hands[1 - sl][0] + (belly(1 - sl)[0] - B.hands[1 - sl][0]) * grab, B.hands[1 - sl][1] + (belly(1 - sl)[1] - B.hands[1 - sl][1]) * grab - bounce * .3, .85, { over: true });
    const kn = [sg * L.W * .5, L.bot + 26], hi = [sg * (L.shx + 60), L.shy - 40], hb = belly(sl), sw = f < 18 + s ? 0 : lift;   // the slap: up to the shoulder, then down ON the knee (f 24+s)
    hands[sl] = f < 18 + s ? H(B.hands[sl][0] + (hb[0] - B.hands[sl][0]) * grab, B.hands[sl][1] + (hb[1] - B.hands[sl][1]) * grab - bounce * .3, .85, { over: true })
      : f < 24 + s ? H(hb[0] + (hi[0] - hb[0]) * lift, hb[1] + (hi[1] - hb[1]) * lift, .6) : H(kn[0] + (B.hands[sl][0] - kn[0]) * home(d, f, 12), kn[1] + (B.hands[sl][1] - kn[1]) * home(d, f, 12) + dip(f, 24 + s, -10, 4), .6);
    return { ...B, y: B.y - 10 * pre - bounce * .7 + dip(f, 24 + s, 14, 5), rot: sg * (5 * on * sin(t * PI / 8)), shrug: 12 * pre + bounce * .6, head: -sg * (8 * grab * (1 - home(d, f)) + 3 * sin(t * PI / 4) * on), hands }; },
  // CHUCKLE: a smaller, polite laugh: three shoulder shakes, hand over the mouth
  chuckle(f, ch, L, B, V, d) { const s = V.d, t = f - 4 - s, on = t > 0 && t < 30 ? Math.exp(-t / 16) : 0, u = tr([[0, 0], [2 + s, 1, 8], [34 + s, 0, 12]], f), hands = B.hands.slice();
    hands[1] = H(B.hands[1][0] + (10 - B.hands[1][0]) * u, B.hands[1][1] + (L.chin - 20 - B.hands[1][1]) * u, .9, { over: true });
    return { ...B, shrug: 8 * on * Math.abs(sin(t * PI / 5)), y: B.y + 4 * on * Math.abs(sin(t * PI / 5)), head: -4 * u, hands }; },
  // CLAP (seated): hands rise to the chest, then claps on ones: a 5 f beat, each contact dips the body and the hands ring; slows and stops before d
  clap(f, ch, L, B, V, d) { return clapBody(f, ch, L, B, V, d, 0); },
  // RISE AND CLAP: the standing ovation. Counter (leans back), pushes up off the seat (feet planted), claps, and sits back down before d
  clap_rise(f, ch, L, B, V, d) { const s = V.d, up = tr([[0, 0], [4 + s, -.12, 5], [9 + s, 1, 12]], f), down = d > 50 ? tr([[0, 0], [d - 22, 1, 14]], f) : 0, k = Math.max(0, up - down);
    const b = clapBody(f, ch, L, B, V, d - 22, 14 + s); b.y = B.y * (1 - k) + (b.y - B.y) - 6 * dip(f, d - 8, 1, 5); b.feet = k > .02 ? B.feet.map((ft, i) => ({ x: ft.x * (1 - .35 * k), kneeK: .25 * (1 - k) + .9 * (1 - k) * k })) : B.feet;
    return b; },
  // HAND UP: wants to ask: notice, quick counter-dip, the arm shoots up beside the head on the snap, two eager pumps, then holds up (dead still), lowers before d
  handup(f, ch, L, B, V, d) { const s = V.d, side = V.b > .4 ? 1 : 0, sgn = side ? 1 : -1, u = tr([[0, 0], [4 + s, -.15, 4], [8 + s, 1, 7]], f) - home(d, f, 12), pump = f > 16 + s && f < 34 + s ? 18 * Math.abs(sin((f - 16 - s) * PI / 9)) : 0;
    const up = [sgn * (L.hr * 1.32 + 24), L.hy - 6 - pump]   /* the rig's arm cannot clear the head top: the fist goes up BESIDE the head (Rick's hand up) */, hands = B.hands.slice(); hands[side] = H(B.hands[side][0] + (up[0] - B.hands[side][0]) * u, B.hands[side][1] + (up[1] - B.hands[side][1]) * u, .35);
    return { ...B, y: B.y - 10 * u + 4 * Math.min(1, pump / 18), rot: -sgn * 4 * u, shrug: [side ? 0 : 14 * u, side ? 14 * u : 0], head: -sgn * 5 * u, hands, }; },
  // DOZE: the head droops in two slow sags (catches itself once), shoulders fall, hands slide off the lap: asleep, dead still
  doze(f, ch, L, B, V, d) { const k = tr([[0, 0], [6, .45, 40, 'soft'], [48, .3, 6], [60, 1, 50, 'soft']], f);
    return { ...B, y: B.y + 18 * k, rot: 5 * k, head: 16 * k, shrug: -12 * k, hands: [H(B.hands[0][0] - 20 * k, B.hands[0][1] + 30 * k), H(B.hands[1][0] + 20 * k, B.hands[1][1] + 30 * k)] }; },
  // WAKE: from the doze: jerks up on the snap (3 f), arms fly out, overshoots, looks left and right, then sits up straight and still
  wake(f, ch, L, B, V, d) { const z = { y: B.y + 18, rot: 5, head: 16, shrug: -12 }, j = tr([[0, 0], [2, 1, 3]], f), back = tr([[0, 0], [10, 1, 14]], f), fl = tr([[0, 0], [2, 1, 3], [9, 0, 12]], f);
    return { ...B, y: z.y + (B.y - 26 - z.y) * j + 26 * back, rot: z.rot * (1 - j) + ring(f, 4, 5), head: z.head * (1 - j) + tr([[0, 0], [14, -9, 6], [24, 9, 7], [36, 0, 10]], f), shrug: z.shrug * (1 - j) + 18 * fl,
      hands: [H(B.hands[0][0] - 120 * fl, B.hands[0][1] - 160 * fl, .5), H(B.hands[1][0] + 120 * fl, B.hands[1][1] - 160 * fl, .5)] }; },
  // WRITE NOTES: the pad on the knee, the pen scribbles in small loops, the head down to it; looks up once (checks the speaker), writes on
  write(f, ch, L, B, V, d) { const s = V.d, u = tr([[0, 0], [3 + s, 1, 10]], f) - home(d, f), w = f > 12 + s ? 1 : 0, a = (f - 12 - s) * .9, look = tr([[0, 0], [40 + s * 3, 1, 6], [58 + s * 3, 0, 8]], f);
    const pd = [-30, L.bot - 26], hands = [H(B.hands[0][0] + (pd[0] - 40 - B.hands[0][0]) * u, B.hands[0][1] + (pd[1] + 6 - B.hands[0][1]) * u, .7), H(B.hands[1][0] + (pd[0] + 30 + 22 * sin(a) * w * (1 - look) - B.hands[1][0]) * u, B.hands[1][1] + (pd[1] - 10 + 6 * cos(a * 2) * w * (1 - look) - B.hands[1][1]) * u, .7, { over: true })];
    return { ...B, y: B.y + 8 * u * (1 - look), head: (6 - 8 * look) * u, shrug: 6 * u, hands, held: u > .3 ? [{ hand: 0, svg: (x, y) => pad(x + 30, y + 4, -4), over: true }, { hand: 1, svg: (x, y) => penS(x, y, -70 + 10 * sin(a)), over: true }] : [] }; },
  // CLOSE NOTEBOOK (exp1): looks at his page (a duck doodle), slaps it shut with a proud little bounce
  closebook(f, ch, L, B, V, d) { const u = tr([[0, 0], [2, 1, 8]], f), shut = tr([[0, 0], [20, 1, 4]], f), pd = [-20, L.chest + 40];
    const hands = [H(B.hands[0][0] + (pd[0] - 50 - B.hands[0][0]) * u, B.hands[0][1] + (pd[1] - B.hands[0][1]) * u, .7), H(B.hands[1][0] + (pd[0] + 60 - 50 * shut - B.hands[1][0]) * u, B.hands[1][1] + (pd[1] - 10 - B.hands[1][1]) * u, .7, { over: true })];
    return { ...B, y: B.y + dip(f, 22, 8, 5) - 6 * shut, shrug: -8 * shut + 6 * u, head: 6 * u * (1 - shut) - 4 * shut + ring(f, 22, 4), hands, held: [{ hand: 0, svg: (x, y) => pad(x + 40, y, -4 - 8 * shut), over: true }] }; },
  // FORM (the survey): both hands hold it up at the chest (held3d form in the R hand), reads: eyes scan (head tilts), one small nod
  form(f, ch, L, B, V, d) { const s = V.d, u = tr([[0, 0], [2 + s, 1, 10]], f), read = f > 14 ? sin((f - 14) * PI / 18) * 3 : 0;
    const hands = [H(B.hands[0][0] + (-48 - B.hands[0][0]) * u, B.hands[0][1] + (L.chest + 40 - B.hands[0][1]) * u, .7), H(B.hands[1][0] + (52 - B.hands[1][0]) * u, B.hands[1][1] + (L.chest + 30 - B.hands[1][1]) * u, .7, { over: true })];
    return { ...B, head: 5 * u + read, shrug: 6 * u, y: B.y + 6 * u + dip(f, 44 + s, 6, 7), hands, held: [{ hand: 1, obj: 'form' }] }; },
  // TICK YES (the YES expert): pen on the form, a big confident tick (down-up stroke on the snap), the pen flicks off, proud chest
  tick(f, ch, L, B, V, d) {   // CB 2026-12-17 "show the paper ... the guy putting the check in YES": the form held up in hand 0 (held3d grip raise, f0 2002), the pen tip
    // in hand 1 travels to the YES box (f 0-10), draws the check along the same path the paper paints (hall state "tick" 2012-2020: down-stroke, then the long up-stroke), lifts off, proud
    const fh = [10, L.chest + 70], k = ch.k || .0035, P = (cx, cy) => [fh[0] + (cx / 384 - .5) * .21 / k, fh[1] - ((1 - cy / 500) * .28 - .02) / k];   // a point of the form canvas in card px
    const A = P(44, 274), Bm = P(62, 300), C = P(98, 248), u = Math.min(1, Math.max(0, (f - 10) / 8)), s1 = 31.6 / 94.8;
    const tip0 = [fh[0] - 140, L.chest + 20], go = tr([[0, 0], [1, 1, 8, 'soft']], f), lift = tr([[0, 0], [19, 1, 6]], f), proud = tr([[0, 0], [24, 1, 8, 'soft']], f);
    let tip = u <= s1 ? [A[0] + (Bm[0] - A[0]) * u / s1, A[1] + (Bm[1] - A[1]) * u / s1] : [Bm[0] + (C[0] - Bm[0]) * (u - s1) / (1 - s1), Bm[1] + (C[1] - Bm[1]) * (u - s1) / (1 - s1)];
    if (f < 10) tip = [tip0[0] + (A[0] - tip0[0]) * go, tip0[1] + (A[1] - 18 - tip0[1]) * go + 18 * go * go];   // the approach, the nib lands on the start of the stroke
    tip = [tip[0] - 40 * lift, tip[1] - 46 * lift + 30 * proud];
    const nib = .071 / k, hand0 = [tip[0] - .5 * nib, tip[1] - .866 * nib];   // the 3D pen in the near-left hand (held3d R, angle -60 mirrored): the nib sits down-right of the fist
    const hands = [H(hand0[0], hand0[1], .3, { over: true }), H(fh[0], fh[1], .7, { over: true })];   // he writes from the LEFT: the arm reaches the YES box (the paper's left edge) without crossing the paper
    return { ...B, y: B.y + 4 + dip(f, 12, 4, 4) - 6 * proud, shrug: 4 - 8 * proud, head: 9 - 4 * u - 12 * proud, hands, held: [{ hand: 1, obj: 'form' }, { hand: 0, obj: 'pen' }] }; },
  // THUMB (seated thumbs up, the YES expert): counter-dip, the thumb snaps up toward the camera, one proud nod, holds it (dead still)
  thumb(f, ch, L, B, V, d) { const u = tr([[0, 0], [3, -.1, 4], [7, 1, 7]], f) - home(d, f), hands = B.hands.slice(); hands[1] = H(B.hands[1][0] + (L.shx + 40 - B.hands[1][0]) * u, B.hands[1][1] + (L.chest - 30 - B.hands[1][1]) * u, .7, { over: true });
    hands[0] = H(B.hands[0][0], B.hands[0][1] - 20 * u, .55, { over: true });
    return { ...B, y: B.y - 10 * u + dip(f, 16, 9, 7), shrug: -8 * u, head: 4 * u + ring(f, 16, 3), hands, held: u > .6 ? [{ hand: 1, svg: thumb, over: true }, { hand: 0, obj: 'form' }] : [{ hand: 0, obj: 'form' }] }; },
  // SIT DOWN (from standing): finds the seat, sinks with the snap, bounces once on the cushion, hands back to the thighs
  sitdown(f, ch, L, B, V, d) { const k = tr([[0, 0], [3, -.06, 4], [6, 1, 9]], f), b = mixB({ ...B, y: 0, feet: feetStandF().map(ft => ({ ...ft, kneeK: .25 })), hands: [H(-L.W * .8, L.bot - 10), H(L.W * .8, L.bot - 10)] }, B, k);
    b.y += -dip(f, 16, 10, 6); return b; },
  // POINT JAB (the complainer, seated, side or front): pipe out of the mouth, jabs it at the screen twice on the words, folds his arms back
  jab(f, ch, L, B, V, d) { const s = 0, u = tr([[0, 0], [3, -.2, 4], [7, 1, 6]], f) - home(d, f, 14), j1 = dip(f, 10, 1, 5), j2 = dip(f, 22, 1, 5);
    const hands = B.hands.slice(); hands[1] = H(B.hands[1][0] + (L.shx + 150 - B.hands[1][0]) * u + 30 * (j1 + j2), B.hands[1][1] + (L.chest - 40 - B.hands[1][1]) * u, .5, { over: true });
    return { ...B, y: B.y + 6 * u - 4 * (j1 + j2), rot: -4 * u, head: -6 * u + 2 * (j1 + j2), shrug: [0, 10 * u], hands, held: u > .4 ? [{ hand: 1, svg: (x, y) => pipe(x, y, -10), over: true }] : [] }; },
  // ARMS FOLDED (sour): arms cross over the belly with a huff (shoulders up then drop), head turns away a little
  fold(f, ch, L, B, V, d) { const u = tr([[0, 0], [2, 1, 9]], f) - home(d, f), huff = tr([[0, 0], [2, 1, 4], [10, 0, 10]], f);
    return { ...B, y: B.y - 4 * huff, shrug: 12 * huff, head: -7 * u, hands: [H(B.hands[0][0] + (L.W * .55 - B.hands[0][0]) * u, B.hands[0][1] + (L.belly - 10 - B.hands[0][1]) * u, .85, { over: true }), H(B.hands[1][0] + (-L.W * .55 - B.hands[1][0]) * u, B.hands[1][1] + (L.belly + 4 - B.hands[1][1]) * u, .85, { over: true })] }; },
};
function clapBody(f, ch, L, B, V, d, f0) {
  const s = V.d + f0, per = 5 + (V.c > .6 ? 1 : 0), stop = Math.max(s + 20, d - 14), u = tr([[0, 0], [s, 1, 8]], f) - (d > 30 ? snap(f - stop, 12) : 0), on = f > s + 8 && f < stop ? 1 : 0;
  const ph = on ? ((f - s - 8) % per) / per : 0, open = on ? Math.abs(cos(ph * PI)) : 1, hit = on && ((f - s - 8) % per) === 0;
  const cy = L.chest + 20, w = 12 + 70 * open;
  const hands = [H(B.hands[0][0] + (-w - B.hands[0][0]) * u, B.hands[0][1] + (cy - B.hands[0][1]) * u - 10 * open * u, .75, { over: true }), H(B.hands[1][0] + (w - B.hands[1][0]) * u, B.hands[1][1] + (cy - B.hands[1][1]) * u - 10 * open * u, .75, { over: true })];
  return { ...B, y: B.y + (hit ? 4 : 0), shrug: 6 * u, head: on ? 2 * sin((f - s) * PI / (per * 2)) * V.a : 0, hands };
}

// ================= STANDING ACTING =================
function standBase(ch, L, view) { return { y: 0, rot: 0, head: 0, shrug: 0, feet: view === 's' ? feetStandS() : feetStandF(), hands: view === 's' ? [H(16, L.bot - 22, .5), H(22, L.bot - 20, .5)] : [H(-L.W - 2, L.bot - 18), H(L.W + 2, L.bot - 18)] }; }
const STAND = {
  // STILL: weight settles onto the back foot (actor's posture), then dead still
  still(f, ch, L, B, V, d) { return { ...B, y: tr([[0, 0], [2, 5, 6], [8, 0, 10]], f), rot: tr([[0, 0], [2, -2, 8]], f) }; },
  // CONDUCTOR (the actor, front): both arms sweep wide like a conductor on the beats of his words, chest out; then the frozen "listen to this" pause
  conduct(f, ch, L, B, V, d) { const s = V.d, beat = 9, n = Math.max(1, Math.floor((d - 24) / beat)), up = tr([[0, 0], [2, -.15, 4], [6, 1, 8]], f) - home(d, f, 12), k = Math.min(n, Math.max(0, (f - 6) / beat)), ph = k % 1, i = Math.floor(k);
    const swing = i < n ? sin(ph * PI) * (i % 2 ? 1 : -.7) : 0, freeze = f > 6 + n * beat ? 1 : 0;
    const wide = [-(L.shx + L.armL * .78), L.shy - L.armL * .25], hands = [H(B.hands[0][0] + (wide[0] - 30 * swing - B.hands[0][0]) * up, B.hands[0][1] + (wide[1] - 50 * swing - 30 * freeze - B.hands[0][1]) * up, .4), H(B.hands[1][0] + (-wide[0] - 30 * swing - B.hands[1][0]) * up, B.hands[1][1] + (wide[1] + 50 * swing - 30 * freeze - B.hands[1][1]) * up, .4)];
    return { ...B, y: -6 * up + 6 * swing * swing, rot: 3 * swing, head: 6 * swing + (freeze ? -5 : 0), shrug: -6 * up, hands }; },
  // CIRCLE (the actor's tic): one finger up, then a slow circle in the air (talking in circles), the eyes follow it, ends with a little flourish
  circle(f, ch, L, B, V, d) { const up = tr([[0, 0], [2, 1, 9]], f) - home(d, f, 12), a = f > 12 ? (f - 12) * PI / 14 : 0, r = f > 12 && f < 12 + 42 ? 46 : 0;
    const c = [L.shx + 70, L.shy - 90], hands = B.hands.slice(); hands[1] = H(B.hands[1][0] + (c[0] + r * cos(a) - B.hands[1][0]) * up, B.hands[1][1] + (c[1] + r * sin(a) - B.hands[1][1]) * up, .45);
    return { ...B, y: -4 * up, head: (6 + 4 * sin(a)) * up, rot: -2 * up, hands}; },
  // POINT (front): counter (pulls the hand back to the chest), snaps the arm out at the crowd, chin follows, a wink on the face (film); holds, then home
  point(f, ch, L, B, V, d) { const sgn = V.b > .5 ? 1 : -1, i = sgn > 0 ? 1 : 0, k = tr([[0, 0], [2, -.3, 5], [7, 1, 5]], f) - home(d, f, 12), tgt = [sgn * (L.shx + L.armL * .9), L.shy - 10], hands = B.hands.slice();
    hands[i] = H(B.hands[i][0] + (tgt[0] - B.hands[i][0]) * k + (k < 0 ? -sgn * 40 * k : 0), B.hands[i][1] + (tgt[1] - B.hands[i][1]) * k + ring(f, 12, 10), .3);
    return { ...B, rot: sgn * 4 * k, head: sgn * 7 * k, y: dip(f, 12, 6, 5), hands}; },
  // HEART (the actor contradicts himself): hand to the heart with a little bow of the head, other hand opens out, holds
  heart(f, ch, L, B, V, d) { const k = tr([[0, 0], [3, 1, 10]], f) - home(d, f), hands = [H(B.hands[0][0] + (-L.W * .9 - 60 - B.hands[0][0]) * k, B.hands[0][1] + (L.chest + 20 - B.hands[0][1]) * k, .5), H(B.hands[1][0] + (30 - B.hands[1][0]) * k, B.hands[1][1] + (L.chest - B.hands[1][1]) * k, .9, { over: true })];
    return { ...B, y: 8 * k, head: -8 * k, shrug: 4 * k, hands }; },
  // GLASSES: one finger pushes the glasses up the nose (after something especially empty), a smug lift of the chin
  glasses(f, ch, L, B, V, d) { const k = tr([[0, 0], [2, 1, 7], [16, 0, 10]], f), hands = B.hands.slice(); hands[1] = H(B.hands[1][0] + (16 - B.hands[1][0]) * k, B.hands[1][1] + (L.hy + 10 - B.hands[1][1]) * k, .9, { over: true });
    return { ...B, head: -5 * tr([[0, 0], [10, 1, 6]], f), y: -4 * k, hands}; },
  // SIDEBURNS: smooths both sideburns before he speaks (nervous ritual), then hands down with a breath
  sideburns(f, ch, L, B, V, d) { const k = tr([[0, 0], [2, 1, 8], [24, 0, 10]], f), str = f > 10 && f < 24 ? 18 * sin((f - 10) * PI / 7) : 0;
    return { ...B, shrug: 10 * k, y: -6 * k, hands: [H(B.hands[0][0] + (-L.hr * 1.05 - B.hands[0][0]) * k, B.hands[0][1] + (L.hy + 20 + str - B.hands[0][1]) * k, .8, { over: true }), H(B.hands[1][0] + (L.hr * 1.05 - B.hands[1][0]) * k, B.hands[1][1] + (L.hy + 20 + str - B.hands[1][1]) * k, .8, { over: true })] }; },
  // WRING (scared, corridor): hands wring at the belly, weight shifts foot to foot, quick glances; never fully still (he is panicking)
  wring(f, ch, L, B, V, d) { const k = tr([[0, 0], [2, 1, 8]], f) - home(d, f), w = sin(f * PI / 6), sh = sin(f * PI / 22);
    return { ...B, x: 6 * sh * k, rot: 2 * sh * k, shrug: 14 * k, y: 6 * k, head: tr([[0, 0], [8, -7, 4], [22, 6, 4], [38, 0, 8]], f), hands: [H(B.hands[0][0] + (-22 + 14 * w - B.hands[0][0]) * k, B.hands[0][1] + (L.belly - 10 * w - B.hands[0][1]) * k, .9, { over: true }), H(B.hands[1][0] + (22 + 14 * w - B.hands[1][0]) * k, B.hands[1][1] + (L.belly + 10 * w - B.hands[1][1]) * k, .9, { over: true })] }; },
  // FIVE ("They'll catch me in five minutes!"): the hand shoots up, open, shakes with panic on the words, the other grabs his own cheek
  five(f, ch, L, B, V, d) { const k = tr([[0, 0], [2, -.2, 3], [5, 1, 6]], f) - home(d, f, 12), sh = f > 8 ? 7 * sin(f * 2.4) : 0;
    return { ...B, y: -14 * k + dip(f, 8, 8, 5), shrug: 16 * k, head: 4 * sin(f * .9) * k, hands: [H(B.hands[0][0] + (-L.hr * .95 - B.hands[0][0]) * k, B.hands[0][1] + (L.hy + 40 - B.hands[0][1]) * k, .9, { over: true }), H(B.hands[1][0] + (L.shx + 40 + sh - B.hands[1][0]) * k, B.hands[1][1] + (L.shy - L.armL * .7 - B.hands[1][1]) * k, .4)] }; },
  // CHEER (arms up, the showman after the applause): counter-crouch, arms fling up on the snap, a small hop of pride, holds the V, then home
  cheer(f, ch, L, B, V, d) { const k = tr([[0, 0], [2, -.25, 4], [6, 1, 6]], f) - home(d, f, 14), hop = dip(f, 6, -22, 8);
    return { ...B, y: 14 * Math.min(0, k) * -1 + hop + dip(f, 14, 8, 5), shrug: -8 * k, head: ring(f, 10, 4), feet: B.feet, hands: [H(B.hands[0][0] + (-L.shx - 70 - B.hands[0][0]) * k, B.hands[0][1] + (L.shy - L.armL * .85 - B.hands[0][1]) * k, .35), H(B.hands[1][0] + (L.shx + 70 - B.hands[1][0]) * k, B.hands[1][1] + (L.shy - L.armL * .85 - B.hands[1][1]) * k, .35)] }; },
  // BOW (front, to the applause): hand to the belly, the whole body sinks and the head goes down (front view: a deep dip), comes up slowly, beaming
  bow(f, ch, L, B, V, d) { const k = tr([[0, 0], [2, -.15, 4], [6, 1, 10], [24, 0, 16, 'soft']], f), hands = [H(B.hands[0][0] - 60 * k, B.hands[0][1] - 40 * k, .6), H(B.hands[1][0] + (10 - B.hands[1][0]) * k, B.hands[1][1] + (L.belly - B.hands[1][1]) * k, .9, { over: true })];
    return { ...B, y: 70 * Math.max(0, k), head: 14 * Math.max(0, k), shrug: 10 * k, feet: B.feet.map(ft => ({ ...ft, kneeK: .3 * Math.max(0, k) })), hands }; },
  // FINGER RULE (the researcher, calm): one finger up, a slow nod, the finger stays (the rule), then down
  rule(f, ch, L, B, V, d) { const k = tr([[0, 0], [6, 1, 12]], f) - home(d, f, 14), hands = B.hands.slice(); hands[1] = H(B.hands[1][0] + (L.shx + 10 - B.hands[1][0]) * k, B.hands[1][1] + (L.shy - 120 - B.hands[1][1]) * k, .5);
    return { ...B, y: dip(f, 22, 7, 10), head: 3 * k, hands}; },
  // FOLD (the researcher's half smile): arms fold over the chest with a slow nod, dead still after
  fold(f, ch, L, B, V, d) { const k = tr([[0, 0], [3, 1, 12]], f) - home(d, f, 12);
    return { ...B, y: dip(f, 18, 6, 10), head: 2 * k, hands: [H(B.hands[0][0] + (L.W * .5 - B.hands[0][0]) * k, B.hands[0][1] + (L.chest + 30 - B.hands[0][1]) * k, .85, { over: true }), H(B.hands[1][0] + (-L.W * .5 - B.hands[1][0]) * k, B.hands[1][1] + (L.chest + 44 - B.hands[1][1]) * k, .85, { over: true })] }; },
  // ADORE (the principal, "extremely articulate"): hand to the chest, the other pushes up her glasses, a melting head tilt, holds
  adore(f, ch, L, B, V, d) { const k = tr([[0, 0], [2, 1, 10]], f) - home(d, f), g = tr([[0, 0], [14, 1, 6], [26, 0, 8]], f);
    return { ...B, y: 6 * k, head: 10 * k, shrug: 8 * k, hands: [H(B.hands[0][0] + (-14 - B.hands[0][0]) * k, B.hands[0][1] + (L.chest + 10 - B.hands[0][1]) * k, .9, { over: true }), H(B.hands[1][0] + (40 - 20 * g - B.hands[1][0]) * k, B.hands[1][1] + (L.chin - 60 * g - B.hands[1][1]) * k, .9, { over: true })] }; },
  // SCRIBBLE (the principal writes "articulate!" on her form): pad up at the chest, fast small loops, a final underline flick
  scribble(f, ch, L, B, V, d) { const k = tr([[0, 0], [2, 1, 8]], f) - home(d, f), a = f * 1.3, w = f > 10 && f < d - 18 ? 1 : 0, ul = tr([[0, 0], [Math.max(12, d - 20), 1, 4]], f);
    return { ...B, head: 6 * k, shrug: 6 * k, y: 4 * k, hands: [H(B.hands[0][0] + (-40 - B.hands[0][0]) * k, B.hands[0][1] + (L.chest + 50 - B.hands[0][1]) * k, .7), H(B.hands[1][0] + (20 + 18 * sin(a) * w + 50 * ul - B.hands[1][0]) * k, B.hands[1][1] + (L.chest + 30 + 6 * cos(a * 2) * w - B.hands[1][1]) * k, .7, { over: true })],
      held: k > .3 ? [{ hand: 0, svg: (x, y) => pad(x + 40, y - 10, 0), over: true }, { hand: 1, svg: (x, y) => penS(x, y, -70), over: true }] : [] }; },
  // PRESENT (the chef): both hands sweep out to the roast (screen right) on the snap, a little hop of joy, holds the presentation
  present(f, ch, L, B, V, d) { const k = tr([[0, 0], [2, -.2, 4], [6, 1, 7]], f) - home(d, f, 12);
    return { ...B, y: dip(f, 6, -14, 7) + dip(f, 13, 8, 5), rot: 5 * k, head: 8 * k + ring(f, 12, 3), shrug: -6 * k, hands: [H(B.hands[0][0] + (40 - B.hands[0][0]) * k, B.hands[0][1] + (L.belly - B.hands[0][1]) * k, .6, { over: true }), H(B.hands[1][0] + (L.shx + L.armL * .8 - B.hands[1][0]) * k, B.hands[1][1] + (L.belly - 10 - B.hands[1][1]) * k, .35)] }; },
  // THUMBS (the chef, to the studio camera): both thumbs pop up, a belly laugh bounce, holds
  thumbs(f, ch, L, B, V, d) { const k = tr([[0, 0], [2, -.15, 3], [5, 1, 6]], f) - home(d, f, 12), b = f > 8 ? Math.abs(sin((f - 8) * PI / 5)) * 10 * Math.exp(-(f - 8) / 30) : 0;
    return { ...B, y: -b + dip(f, 8, 8, 4), shrug: 8 * k + b * .4, hands: [H(B.hands[0][0] + (-L.shx - 20 - B.hands[0][0]) * k, B.hands[0][1] + (L.chest - 20 - B.hands[0][1]) * k, .6, { over: true }), H(B.hands[1][0] + (L.shx + 20 - B.hands[1][0]) * k, B.hands[1][1] + (L.chest - 20 - B.hands[1][1]) * k, .6, { over: true })],
      held: k > .6 ? [{ hand: 0, svg: thumb, over: true }, { hand: 1, svg: thumb, over: true }] : [] }; },
  // HANDOUT (the researcher hands out forms, front): reaches out to a seat, the form leaves the hand, back to the stack on the other arm
  // GIVE (the Researcher hands ONE survey form to the seated expert in front of him): leans in, the right arm reaches out and down with the
  // form, holds it there while the expert takes it (the form changes hands at f 6), pulls back, a small satisfied nod (CB 2026-12-17)
  give(f, ch, L, B, V, d) { const out = tr([[0, 0], [1, 1, 5], [9, 0, 7]], f), nod = dip(f, 11, 1, 5);
    const hands = [H(-36, L.chest + 50, .7, { over: true }), H(B.hands[1][0] + (L.shx + L.armL * .9 - B.hands[1][0]) * out, B.hands[1][1] + (L.chest + 110 - B.hands[1][1]) * out, .5, { over: true })];
    return { ...B, rot: 10 * out, y: 14 * out, head: 10 * out + 5 * nod, shrug: 4 * out, hands, held: [{ hand: 1, obj: 'form' }] }; },
  handout(f, ch, L, B, V, d) { const per = 26, ph = (f % per) / per, out = f < d - 14 ? sin(ph * PI) : 0, hands = [H(-40, L.chest + 40, .7, { over: true }), H(B.hands[1][0] + (L.shx + L.armL * .75 * out - B.hands[1][0]) * Math.min(1, f / 8), B.hands[1][1] + (L.chest + 60 * out - B.hands[1][1]) * Math.min(1, f / 8), .5, { over: true })];
    return { ...B, rot: 4 * out, y: 10 * out, head: 6 * out, hands, held: [{ hand: 0, obj: 'form' }] }; },
};
STAND.sfold = STAND.fold;
// CHALK, BACK VIEW (2026-12-17, CB: writers faced the lens with the board behind them): his back to us, facing the slate. The writing arm goes
// up to the board and writes in loops that travel along it, a tap for the full stop, then comes down; the other hand rests on the hip.
STAND.chalk = (f, ch, L, B, V, d) => { const k = tr([[0, 0], [2, -.15, 4], [6, 1, 8]], f) - home(d, f, 12), w = f > 12 && f < d - 16 ? 1 : 0, a = (f - 12) * .55, along = Math.min(1, Math.max(0, (f - 12) / Math.max(20, d - 30)));
  const tip = [L.shx + 120 + 28 * sin(a) * w + 50 * along, L.shy - 80 + 20 * cos(a * 1.7) * w + 16 * along], tap = dip(f, Math.max(14, d - 18), 1, 4);
  return { ...B, rot: -3 * k + 2 * sin(a * .5) * w, y: dip(f, 6, 5, 5), head: (3 + 4 * sin(a * .5) * w) * k, hands: [H(-L.W + 2, L.bot - 40, .55), H(B.hands[1][0] + (tip[0] + 14 * tap - B.hands[1][0]) * k, B.hands[1][1] + (tip[1] - B.hands[1][1]) * k, .5)], held: k > .4 ? [{ hand: 1, svg: chalkS, over: true }] : [] }; };
// WALK (front or back view): a step every 6 f, body bobs on the passing step, arms swing opposite to the feet
STAND.walk = (f, ch, L, B, V, d) => { const p = (f % 12) / 12, s = sin(2 * PI * p); return { ...B, y: -8 * Math.abs(sin(2 * PI * p)), rot: 2 * s, feet: [{ x: -36, lift: Math.max(0, s) * 46, kneeK: .35 }, { x: 34, lift: Math.max(0, -s) * 46, kneeK: .35 }], hands: [H(-L.W - 4, L.bot - 18 + 18 * s, .45), H(L.W + 4, L.bot - 18 - 18 * s, .45)] }; };
// SIDE-VIEW STANDING MOVES (side or 3/4: chalk at the board, the push, the drop, the lean to the TV)
const SIDE = {
  still(f, ch, L, B, V, d) { return { ...B, rot: tr([[0, 0], [2, -2, 8]], f), y: tr([[0, 0], [2, 4, 6], [8, 0, 10]], f) }; },
  // CHALK (actor or researcher at the board, which stands at +x): reaches up, writes on the snap in loops that move along, taps a final dot, steps the hand back
  chalk(f, ch, L, B, V, d) { const k = tr([[0, 0], [2, -.15, 4], [6, 1, 8]], f) - home(d, f, 12), w = f > 12 && f < d - 16 ? 1 : 0, a = (f - 12) * .55, along = Math.min(1, Math.max(0, (f - 12) / Math.max(20, d - 30)));
    const tip = [140 + 30 * sin(a) * w - 40 * along, L.shy - 60 + 26 * cos(a * 1.7) * w + 80 * along], tap = dip(f, Math.max(14, d - 18), 1, 4);
    return { ...B, rot: 6 * k, y: dip(f, 6, 6, 5), head: (-6 + 4 * sin(a * .5) * w) * k, hands: [H(-20, L.bot - 30, .6), H(B.hands[1][0] + (tip[0] + 16 * tap - B.hands[1][0]) * k, B.hands[1][1] + (tip[1] - B.hands[1][1]) * k, .5)], held: k > .4 ? [{ hand: 1, svg: chalkS, over: true }] : [] }; },
  // PUSH (the researcher pushes the actor through the doors): both palms forward, the body leans into it on the snap, a step, recovers
  push(f, ch, L, B, V, d) { const k = tr([[0, 0], [2, -.3, 5], [7, 1, 5], [20, .2, 12]], f);
    return { ...B, rot: 14 * k, x: 20 * k, y: dip(f, 8, 8, 4), feet: [{ x: -30 }, { x: 22 + 40 * Math.max(0, k), lift: 20 * dip(f, 6, 1, 6) }], hands: [H(30 + 140 * Math.max(0, k), L.chest + 30, .4), H(50 + 150 * Math.max(0, k), L.chest + 10, .4)] }; },
  // STUMBLE (the actor, pushed): jolts forward, arms flail, catches his balance on the next step
  stumble(f, ch, L, B, V, d) { const k = tr([[0, 0], [1, 1, 3], [10, .2, 10]], f);
    return { ...B, rot: 18 * k, x: 30 * k, y: dip(f, 4, 12, 6), head: -10 * k, feet: [{ x: -24 }, { x: 24 + 60 * k, lift: 40 * dip(f, 2, 1, 8) }], hands: [H(-60 - 60 * k, L.shy - 60 * k, .5), H(90 + 40 * k, L.shy - 80 * k, .5)] }; },
  // LEAN TO THE TV (the viewer): leans right in, nose to the glass, hands on his knees, dreamy sway
  leantv(f, ch, L, B, V, d) { const k = tr([[0, 0], [3, 1, 14, 'soft']], f), sw = f > 20 ? 2 * sin((f - 20) * PI / 30) : 0;
    return { ...B, rot: 22 * k + sw, y: 26 * k, head: 6 * k, feet: [{ x: -30, kneeK: 1 }, { x: 26, kneeK: 1 }], hands: [H(60, L.bot + 40 * k, .6), H(80, L.bot + 30 * k, .6)] }; },
  // FORK (the viewer): lifts his fork to his mouth, bites air, looks at the empty fork, sags
  fork(f, ch, L, B, V, d) { const k = tr([[0, 0], [2, 1, 9]], f), bite = dip(f, 12, 1, 6), look = tr([[0, 0], [22, 1, 8]], f), sag = tr([[0, 0], [34, 1, 20, 'soft']], f);
    return { ...B, rot: 6 - 6 * look + 8 * sag, y: 10 * sag, head: -4 * bite + 6 * look + 10 * sag, shrug: -10 * sag, feet: [{ x: -30, kneeK: .4 }, { x: 26, kneeK: .4 }], hands: [H(-20, L.bot - 30, .6), H(B.hands[1][0] + (100 - 30 * look - B.hands[1][0]) * k, B.hands[1][1] + (L.chin - 10 + 40 * look + 60 * sag - B.hands[1][1]) * k, .6)], held: [{ hand: 1, obj: 'fork' }] }; },
  // MAGAZINE (the actor in the office): holds the thin magazine up to the light, squints, turns it (so thin!)
  magazine(f, ch, L, B, V, d) { const k = tr([[0, 0], [2, 1, 9]], f) - home(d, f), turn = f > 16 ? sin((f - 16) * PI / 16) : 0;
    return { ...B, rot: -6 * k, head: -10 * k, y: -6 * k, hands: [H(-10, L.bot - 30, .6), H(B.hands[1][0] + (250 - B.hands[1][0]) * k, B.hands[1][1] + (L.shy - 60 - B.hands[1][1]) * k, .45)], held: k > .3 ? [{ hand: 1, svg: (x, y) => mag(x + 30, y - 70, -6, 0, Math.max(0, turn) * .92), over: true }] : [] }; },
  // DROP (the researcher drops one magazine on the desk at +x): holds it out, lets go on the snap, the hand flicks open, dusts his palms
  drop(f, ch, L, B, V, d) { const k = tr([[0, 0], [2, 1, 9]], f) - home(d, f), go = f > 14, dust = f > 22 && f < 34 ? 10 * sin((f - 22) * PI / 4) : 0;
    return { ...B, rot: 6 * k, head: 6 * k, hands: [H(20 + dust, L.chest + 40, .7, { over: true }), H(B.hands[1][0] + (150 - 40 * (go ? 1 : 0) - B.hands[1][0]) * k, B.hands[1][1] + (L.chest + 30 - dust - B.hands[1][1]) * k, .5)], held: k > .3 && !go ? [{ hand: 1, svg: (x, y) => mag(x, y + 20, 80), over: true }] : [] }; },
  // SLIDE (the researcher slides the name plate across the desk at +x): reaches, palm flat, slides it on, taps it once
  slide(f, ch, L, B, V, d) { const k = tr([[0, 0], [2, 1, 8]], f) - home(d, f), sl = tr([[0, 0], [10, 1, 10]], f);
    return { ...B, rot: 16 * k, y: 20 * k + dip(f, 22, 6, 4), head: 8 * k, hands: [H(-10, L.bot - 30, .6), H(B.hands[1][0] + (130 + 70 * sl - B.hands[1][0]) * k, B.hands[1][1] + (L.bot - 20 - B.hands[1][1]) * k, .5)] }; },
  // TAP CLOCK (the researcher at the wall clock at +x): one finger taps the glass twice on the words
  tapclock(f, ch, L, B, V, d) { const k = tr([[0, 0], [2, 1, 9]], f) - home(d, f), t1 = dip(f, 12, 1, 4), t2 = dip(f, 20, 1, 4);
    return { ...B, rot: -3 * k, head: -8 * k, hands: [H(-10, L.bot - 30, .6), H(B.hands[1][0] + (170 + 14 * (t1 + t2) - B.hands[1][0]) * k, B.hands[1][1] + (L.shy - 150 - B.hands[1][1]) * k, .4)]}; },
  // BOW (side, to the applause): a deep showman bow from the hips, hand to the belly, the other arm sweeps out behind, comes up beaming
  bow(f, ch, L, B, V, d) { const k = tr([[0, 0], [2, -.15, 4], [6, 1, 10], [26, 0, 16, 'soft']], f);
    return { ...B, rot: 34 * Math.max(0, k) - 4 * Math.min(0, k), y: 10 * k, head: 8 * k, hands: [H(-60 - 80 * k, L.chest + 40 - 60 * k, .5), H(40, L.belly, .8, { over: true })] }; },
};

// ---------- build the styles the film uses (moves/nx_keys.mjs, written by build_film.py) ----------
// key = <move>.<view>.<variation>.<frames>; view f|b|q|s, or 'a' (auto): the act's own view (film.json act view), so a seated person turns
// front / 3/4 / side / back as the camera goes round the chair without the move restarting
const VW = { front: 'f', back: 'b', '34': 'q', side: 's' };
function make(key) {
  const [mv, view0 = 'f', v = '0', d = '60'] = key.split('.'), V = VR(+v), dur = +d;
  if (!SEATED[mv] && !STAND[mv] && !SIDE[mv]) throw new Error('nx.mjs: unknown move ' + mv);
  const isSeat = !!SEATED[mv];
  return { key, name: key, pose: (t, ch) => {
    const view = view0 === 'a' ? (VW[ch.vw] || 'f') : view0, side = view === 's' || view === 'q';
    let fn, base, sideDraw = false;
    if (isSeat) { fn = SEATED[mv]; base = (c, L) => seatBase(c, L, view); }
    else if (side && SIDE[mv]) { fn = SIDE[mv]; base = (c, L) => standBase(c, L, 's'); sideDraw = true; }
    else if (STAND[mv]) { fn = STAND[mv]; base = (c, L) => standBase(c, L, view === 'b' ? 'f' : view); }
    else { fn = SIDE[mv]; base = (c, L) => standBase(c, L, 's'); sideDraw = true; }
    const f = Math.round(t * 30 * 100) / 100, L = LM(ch), B = base(ch, L), b = fn(Math.max(0, f), ch, L, B, V, dur);
    const vw = sideDraw ? (view === 'q' ? 'q' : 's') : view;
    if (isSeat) return seatOut(vw, b, ch);
    if (vw === 'b') b.hands = b.hands.map(h => h && Object.assign([...h], { behind: h[1] > L.shy - 40 }));
    return out(vw, b, ch);
  } };
}
export default { title: 'EXPERT NONSENSE episode moves', dur: 4, styles: KEYS.map(make) };
export const front = { title: 'EXPERT NONSENSE episode moves (front)', dur: 4, styles: KEYS.map(make) };
