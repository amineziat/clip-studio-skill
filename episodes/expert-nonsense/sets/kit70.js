// kit70.js: shared builders for THE EXPERT WHO SAID NOTHING (1970 interiors). Plan metres, Z up; every builder works in a
// local frame whose FRONT faces local -Y (a yaw turns it). Painted canvas textures are seeded, so every render is the same.
// Palette (LOOK_BIBLE.md): walnut, burnt orange, avocado, mustard, teal; the only red is the actor's bow tie (never in a set).
export const PAL = {
  walnut: '#6b4429', walnutD: '#4a2c1a', walnutL: '#8a5a36', orange: '#c8622a', orangeD: '#9c4a20', mustard: '#d0a23a', mustardD: '#a87e22',
  avocado: '#8a9a44', avocadoD: '#66742e', teal: '#2f8f95', tealD: '#1f6468', cream: '#f2e6c8', creamD: '#d9c9a4', ink: '#2a1a1f',
  board: '#2f5a44', boardD: '#24463a', chalk: '#f4f1e6', brass: '#d8a84a', steel: '#8a9298', plaster: '#efe4cc', lino: '#c9b58a',
};
const FONT = (w, px) => `${w} ${px}px "Liberation Sans", "DejaVu Sans", Arial, sans-serif`;
export const SEAT_H = 0.44;   // seat top height of every chair (moves/nx.mjs uses the same number)
const HAND = px => `bold ${px}px "DejaVu Sans", "Liberation Sans", Arial, sans-serif`;

export function makeKit(THREE, scene, ctx, seed0 = 7) {
  const { B2T, toon } = ctx, V = (x, y, z) => B2T([x, y, z]);
  let s = seed0; const rnd = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }, rr = (a, b) => a + (b - a) * rnd();
  const REL = (kind, c, o = {}) => (typeof ctx.relief === 'function') ? ctx.relief(kind, c, o) : toon(c);
  const MET = (kind, o = {}) => (ctx.pbr && typeof ctx.pbr.metal === 'function') ? ctx.pbr.metal(kind, o) : toon(o.toon || '#888888');
  const basic = (c, o = {}) => new THREE.MeshBasicMaterial({ color: c, ...o });
  const jit = (hex, a = 1) => { const c = new THREE.Color(hex), h = {}; c.getHSL(h); c.setHSL(h.h + rr(-.01, .01) * a, Math.min(1, Math.max(0, h.s + rr(-.06, .06) * a)), Math.min(1, Math.max(0, h.l + rr(-.06, .06) * a))); return '#' + c.getHexString(); };
  const cnv = (w, h, draw, rep = true) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; t.userData = { canvas: c, g }; return t; };
  const mottle = (g, w, h, n, cols, r0, r1, a) => { for (let i = 0; i < n; i++) { g.globalAlpha = a * rr(.3, 1); g.fillStyle = cols[i % cols.length]; g.beginPath(); g.ellipse(rr(0, w), rr(0, h), rr(r0, r1), rr(r0, r1) * rr(.4, 1), rr(0, 3), 0, 7); g.fill(); } g.globalAlpha = 1; };
  // ---------- materials ----------
  const TM = (tex, color = '#ffffff', tile = 1) => { const m = toon(color, { map: tex }); m.userData.tile = tile; return m; };
  const uvBox = (geo, w, h, d, tile) => { const uv = geo.attributes.uv, D = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]]; for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) { const i = f * 4 + k; uv.setXY(i, uv.getX(i) * D[f][0] / tile, uv.getY(i) * D[f][1] / tile); } return geo; };
  const add = (geo, mat, name, role, p, parent = scene, shadow = true) => { const m = new THREE.Mesh(geo, mat); m.name = name; m.userData.role = role; if (p) m.position.copy(p); m.castShadow = shadow; m.receiveShadow = true; (parent || scene).add(m); return m; };
  const bgeo = (w, h, d, mat) => { const g = new THREE.BoxGeometry(w, h, d); return mat && mat.userData && mat.userData.tile ? uvBox(g, w, h, d, mat.userData.tile) : g; };
  const box = (x0, x1, y0, y1, z0, z1, mat, name, role = 'wood', parent = scene, shadow = true) => add(bgeo(Math.abs(x1 - x0), Math.abs(z1 - z0), Math.abs(y1 - y0), mat), mat, name, role, V((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), parent, shadow);
  const bar = (a, b, r, mat, name, role = 'metal', parent = scene, r2 = r, segs = 10) => { const A = V(...a), Bv = V(...b), d = Bv.clone().sub(A), L = Math.max(d.length(), 1e-4); const m = add(new THREE.CylinderGeometry(r2, r, L, segs), mat, name, role, A.clone().add(d.clone().multiplyScalar(.5)), parent); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return m; };
  const cyl = (x, y, z0, z1, r, mat, name, role = 'wood', parent = scene, r2 = r, segs = 20) => add(new THREE.CylinderGeometry(r2, r, Math.max(1e-3, z1 - z0), segs), mat, name, role, V(x, y, (z0 + z1) / 2), parent);
  const grp = (x, y, z, yawDeg = 0, name = 'group', parent = scene) => { const g = new THREE.Group(); g.name = name; g.position.copy(V(x, y, z)); g.rotation.y = yawDeg * Math.PI / 180; (parent || scene).add(g); return g; };
  // a flat picture on a wall: plane facing local -Y (toward the room when the wall is at +Y), or any normal via yaw
  const plane = (w, h, mat, name, role = 'plaster', parent = scene) => { const m = add(new THREE.PlaneGeometry(w, h), mat, name, role, null, parent, false); return m; };
  const decal = (x, y, z, w, h, tex, yawDeg, name, parent = scene, lit = true, role = 'plaster') => { const g = grp(x, y, z, yawDeg, name + '_g', parent); const mat = lit ? toon('#ffffff', { map: tex, transparent: true }) : basic('#ffffff', { map: tex, transparent: true, toneMapped: false }); const m = plane(w, h, mat, name, role, g); return m; };
  // ---------- painted textures ----------
  const TEX = {
    panels: (base = PAL.walnut) => cnv(512, 512, (g, w, h) => { const n = 4, sw = w / n; for (let i = 0; i < n; i++) { g.fillStyle = jit(base, 1.2); g.fillRect(i * sw, 0, sw, h); g.strokeStyle = 'rgba(30,14,6,.25)'; g.lineWidth = 1.2;
        for (let k = 0; k < 9; k++) { g.beginPath(); let x = i * sw + rr(4, sw - 4); g.moveTo(x, 0); for (let y = 0; y <= h; y += 24) { x += rr(-2, 2); g.lineTo(x, y); } g.stroke(); }
        g.fillStyle = 'rgba(20,8,2,.7)'; g.fillRect(i * sw, 0, 4, h); g.fillStyle = 'rgba(255,220,180,.10)'; g.fillRect(i * sw + 4, 0, 3, h); } mottle(g, w, h, 160, ['#3a2010', '#a8784e'], 6, 40, .08); }),
    carpet: (a = PAL.orange, b = PAL.orangeD, c = PAL.mustard) => cnv(512, 512, (g, w, h) => { g.fillStyle = a; g.fillRect(0, 0, w, h); mottle(g, w, h, 2600, [b, jit(a, 2), '#e08a4a'], 1, 3, .5);
        g.strokeStyle = c; g.globalAlpha = .55; g.lineWidth = 6; for (let y = 0; y < h; y += 128) for (let x = 0; x < w; x += 128) { g.beginPath(); g.arc(x + 64, y + 64, 34, 0, 7); g.stroke(); g.beginPath(); g.arc(x + 64, y + 64, 14, 0, 7); g.stroke(); } g.globalAlpha = 1; }),
    lino: (a = PAL.lino, b = '#a8946a') => cnv(512, 512, (g, w, h) => { const n = 4, s2 = w / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = (i + j) % 2 ? jit(a, .6) : jit(b, .6); g.fillRect(i * s2, j * s2, s2, s2); } mottle(g, w, h, 900, ['#ffffff', '#5a4a30'], 2, 9, .08); g.strokeStyle = 'rgba(40,30,20,.25)'; for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * s2, 0); g.lineTo(i * s2, h); g.moveTo(0, i * s2); g.lineTo(w, i * s2); g.stroke(); } }),
    wallpaper: (a = '#e9cf98', b = PAL.orange, c = PAL.walnutL) => cnv(512, 512, (g, w, h) => { g.fillStyle = a; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 128) for (let x = 0; x < w; x += 128) { const o = (y / 128) % 2 ? 64 : 0;
        g.fillStyle = b; g.globalAlpha = .55; g.beginPath(); g.arc(x + o, y, 50, 0, 7); g.fill(); g.fillStyle = a; g.globalAlpha = 1; g.beginPath(); g.arc(x + o, y, 34, 0, 7); g.fill(); g.fillStyle = c; g.globalAlpha = .5; g.beginPath(); g.arc(x + o, y, 18, 0, 7); g.fill(); g.globalAlpha = 1; } mottle(g, w, h, 300, ['#ffffff', '#8a6a40'], 4, 18, .05); }),
    plaster: (a = PAL.plaster) => cnv(256, 256, (g, w, h) => { g.fillStyle = a; g.fillRect(0, 0, w, h); mottle(g, w, h, 500, ['#ffffff', jit(a, 2), '#c8b89a'], 3, 22, .12); }),
    tiles: (a = '#f4efe2', grout = '#c9c0ae', n = 8, acc = null) => cnv(512, 512, (g, w, h) => { g.fillStyle = grout; g.fillRect(0, 0, w, h); const s2 = w / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = acc && (i * 3 + j * 5) % 7 === 0 ? acc : jit(a, .4); g.fillRect(i * s2 + 2, j * s2 + 2, s2 - 4, s2 - 4); g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(i * s2 + 4, j * s2 + 4, s2 - 8, 4); } }),
    wood: (a = PAL.walnutL) => cnv(256, 256, (g, w, h) => { g.fillStyle = a; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(40,20,8,.28)'; for (let k = 0; k < 26; k++) { g.lineWidth = rr(.6, 1.6); g.beginPath(); let y = rr(0, h); g.moveTo(0, y); for (let x = 0; x <= w; x += 16) { y += rr(-1.2, 1.2); g.lineTo(x, y); } g.stroke(); } }),
  };
  // text on a canvas (signs, labels): one line or several, centred
  const sign = (lines, w, h, o = {}) => cnv(w, h, (g) => { if (o.bg) { g.fillStyle = o.bg; g.fillRect(0, 0, w, h); } if (o.border) { g.strokeStyle = o.border; g.lineWidth = o.bw || 10; g.strokeRect(o.bw / 2 || 5, o.bw / 2 || 5, w - (o.bw || 10), h - (o.bw || 10)); }
      const L = Array.isArray(lines) ? lines : [lines], px = o.px || h / (L.length + .6) * .75; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = o.hand ? HAND(px) : FONT(o.weight || 'bold', px); g.fillStyle = o.ink || PAL.ink;
      L.forEach((t, i) => { const y = h / 2 + (i - (L.length - 1) / 2) * px * 1.18; if (o.spacing) { g.letterSpacing = o.spacing + 'px'; } g.fillText(t, w / 2, y); }); if (o.after) o.after(g, w, h); }, false);
  // ---------- chalk drawing helpers (on a 2d context, board pixels) ----------
  const chalk = {
    line(g, pts, wd = 7, col = PAL.chalk) { g.strokeStyle = col; g.lineCap = g.lineJoin = 'round'; for (let pass = 0; pass < 2; pass++) { g.globalAlpha = pass ? .35 : .9; g.lineWidth = pass ? wd * 1.8 : wd; g.beginPath(); pts.forEach(([x, y], i) => { const jx = x + rr(-1.2, 1.2), jy = y + rr(-1.2, 1.2); i ? g.lineTo(jx, jy) : g.moveTo(jx, jy); }); g.stroke(); } g.globalAlpha = 1; },
    arrowHead(g, x, y, ang, sz = 26, wd = 7) { this.line(g, [[x + Math.cos(ang + 2.6) * sz, y + Math.sin(ang + 2.6) * sz], [x, y], [x + Math.cos(ang - 2.6) * sz, y + Math.sin(ang - 2.6) * sz]], wd); },
    spiral(g, cx, cy, r0, r1, turns, wd = 7, arrow = true) { const pts = []; const N = Math.round(turns * 60); for (let i = 0; i <= N; i++) { const u = i / N, a = u * turns * 6.283, r = r0 + (r1 - r0) * u; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } this.line(g, pts, wd); if (arrow) { const [x1, y1] = pts[N], [x0, y0] = pts[N - 3]; this.arrowHead(g, x1, y1, Math.atan2(y1 - y0, x1 - x0), 28, wd); } },
    loop(g, x0, y0, x1, y1, bulge, wd = 7) { const pts = []; for (let i = 0; i <= 50; i++) { const u = i / 50, x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u - Math.sin(u * Math.PI) * bulge; const lx = Math.sin(u * Math.PI * 2) * bulge * .35 * (u > .35 && u < .75 ? 1 : 0); pts.push([x + lx, y + (u > .35 && u < .75 ? Math.cos(u * Math.PI * 4) * bulge * .25 : 0)]); } this.line(g, pts, wd); const [a, b] = pts[50], [c, d] = pts[47]; this.arrowHead(g, a, b, Math.atan2(b - d, a - c), 26, wd); },
    text(g, t, x, y, px, rot = 0, col = PAL.chalk) { g.save(); g.translate(x, y); g.rotate(rot); g.font = HAND(px); g.textBaseline = 'middle'; g.fillStyle = col; g.globalAlpha = .9; g.fillText(t, 0, 0); g.globalAlpha = .3; g.fillText(t, 2, 1.5); g.restore(); g.globalAlpha = 1; },
    duck(g, x, y, k = 1, wd = 7) { const P = (a) => a.map(([u, v]) => [x + u * k, y + v * k]); const body = []; for (let i = 0; i <= 40; i++) { const a = Math.PI * .1 + i / 40 * Math.PI * 1.25; body.push([Math.cos(a) * 70, Math.sin(a) * 38 + 10]); }
      this.line(g, P(body), wd); const head = []; for (let i = 0; i <= 36; i++) { const a = i / 36 * 6.283; head.push([-58 + Math.cos(a) * 26, -38 + Math.sin(a) * 24]); } this.line(g, P(head), wd); this.line(g, P([[-84, -38], [-112, -30], [-84, -26]]), wd); g.fillStyle = PAL.chalk; g.beginPath(); g.arc(x - 62 * k, y - 44 * k, 4.5 * k, 0, 7); g.fill(); this.line(g, P([[62, -6], [92, -22], [74, 8]]), wd); this.line(g, P([[-20, 22], [30, 18]]), wd * .7); },
    smudge(g, w, h) { g.globalAlpha = .07; for (let i = 0; i < 40; i++) { g.fillStyle = PAL.chalk; g.beginPath(); g.ellipse(rr(0, w), rr(0, h), rr(30, 140), rr(10, 40), rr(-.4, .4), 0, 7); g.fill(); } g.globalAlpha = 1; },
  };
  // green chalkboard surface with a drawing callback (draw(g, w, h, chalk)); returns the texture so a set can redraw it (live strokes)
  const boardTex = (draw, W = 1536, H = 832) => cnv(W, H, (g, w, h) => { g.fillStyle = PAL.board; g.fillRect(0, 0, w, h); mottle(g, w, h, 300, [PAL.boardD, '#3a6a52', '#4e7d62'], 20, 90, .25); chalk.smudge(g, w, h); if (draw) draw(g, w, h, chalk); }, false);
  // ---------- furniture (front = local -Y) ----------
  const M = {
    walnut: TM(TEX.wood(PAL.walnut), '#ffffff', .8), walnutL: TM(TEX.wood(PAL.walnutL), '#ffffff', .8), mustard: toon(PAL.mustard), orange: toon(PAL.orange), avocado: toon(PAL.avocado), teal: toon(PAL.teal),
    cream: toon(PAL.cream), ink: toon('#2a2228'), steel: MET('steel', { color: '#aab4bc', rough: .35, seed: 3, toon: '#8a9298' }), chrome: MET('steel', { color: '#e4eaee', rough: .12, seed: 5, toon: '#c8d0d6' }),
    brass: MET('brass', { seed: 11, toon: PAL.brass }), black: toon('#2c2a30'), glass: new THREE.MeshPhysicalMaterial({ color: '#cfe8ff', roughness: .05, transmission: .6, transparent: true, opacity: .35, thickness: .01 }),
  };
  // rounded cushion (a bevelled rounded rectangle, extruded) and its piping seam (a tube along the edge); both in the XY plane, thickness along +Z
  const rrect = (w, h, r) => { const sh = new THREE.Shape(), x = -w / 2, y = -h / 2; sh.moveTo(x + r, y); sh.lineTo(x + w - r, y); sh.quadraticCurveTo(x + w, y, x + w, y + r); sh.lineTo(x + w, y + h - r); sh.quadraticCurveTo(x + w, y + h, x + w - r, y + h); sh.lineTo(x + r, y + h); sh.quadraticCurveTo(x, y + h, x, y + h - r); sh.lineTo(x, y + r); sh.quadraticCurveTo(x, y, x + r, y); return sh; };
  const GC = {}; const cushGeo = (w, h, t, bev) => GC['c' + [w, h, t, bev]] ||= new THREE.ExtrudeGeometry(rrect(w - 2 * bev, h - 2 * bev, .04), { depth: t - 2 * bev, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelSegments: 4, curveSegments: 8 }).translate(0, 0, bev);
  const pipeGeo = (w, h, z) => GC['p' + [w, h, z]] ||= new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rrect(w - .004, h - .004, .06).getSpacedPoints(48).map(p => new THREE.Vector3(p.x, p.y, z)), true), 64, .006, 6, true);
  const CM = {}; const CUSH = c => CM[c] ||= (() => { const t = cnv(128, 128, (g2, w, h) => { g2.fillStyle = c; g2.fillRect(0, 0, w, h); mottle(g2, w, h, 260, ['#ffffff', '#000000', c], 1, 3, .06); g2.globalAlpha = .08; g2.strokeStyle = '#000'; for (let i = 0; i < w; i += 4) { g2.beginPath(); g2.moveTo(i, 0); g2.lineTo(i, h); g2.stroke(); } g2.globalAlpha = 1; }); t.repeat && t.repeat.set(3, 3); return toon('#ffffff', { map: t }); })();
  const F = {
    // 1970 hotel conference chair, real parts: padded seat and back (rounded, bevelled cushions with piping seams), chrome tube frame
    // (4 legs, side rails, front and back stretchers, back posts), plastic glides, black under-shell. Seat TOP at SEAT_H (the seated moves
    // put the hips there: moves/nx.mjs SEAT_H). Front = local -Y; the back stands at local +Y. o.col cushion colour, o.wear 0..1 (a sag, a scuff).
    chair(x, y, yaw = 0, col = PAL.mustard, parent = scene, o = {}) { const g = grp(x, y, 0, yaw, 'chair', parent), c = jit(col, .5), cm = CUSH(c), pip = toon(jit(c, .3) && new THREE.Color(c).multiplyScalar(.72).getStyle()), SH = SEAT_H;
      const seat = add(cushGeo(.46, .44, .07, .03), cm, 'chair_seat', 'cloth', V(0, 0, SH - .07), g); seat.rotation.x = -Math.PI / 2;
      const ps = add(pipeGeo(.46, .44, .03), pip, 'chair_seat_piping', 'cloth', V(0, 0, SH - .035), g, false); ps.rotation.x = -Math.PI / 2;
      box(-.21, .21, -.2, .2, SH - .1, SH - .07, M.black, 'chair_seat_shell', 'plastic', g, false);
      const bk = grp(0, .245, SH + .06, 0, 'chair_back_g', g); bk.rotation.x = -.13;   // the back leans back 7 deg
      const back = add(cushGeo(.44, .32, .06, .028), cm, 'chair_back', 'cloth', V(0, 0, .2), bk); back.rotation.x = 0; back.position.copy(V(0, .03, .2)); back.rotation.set(0, 0, 0);
      const pb = add(pipeGeo(.44, .32, .028), pip, 'chair_back_piping', 'cloth', V(0, .0, .2), bk, false);
      box(-.2, .2, .06, .075, .06, .34, M.black, 'chair_back_shell', 'plastic', bk, false);
      const T = .011; for (const sx of [-1, 1]) { bar([sx * .2, -.19, 0.012], [sx * .205, -.185, SH - .1], T, M.chrome, 'chair_leg', 'metal', g); bar([sx * .2, .19, .012], [sx * .2, .2, SH - .1], T, M.chrome, 'chair_leg', 'metal', g);
        bar([sx * .205, -.19, SH - .1], [sx * .205, .2, SH - .1], T, M.chrome, 'chair_rail', 'metal', g); bar([sx * .2, .2, SH - .1], [sx * .2, .29, SH + .4], T, M.chrome, 'chair_post', 'metal', g);
        bar([sx * .2, -.19, .16], [sx * .2, .19, .16], T * .8, M.chrome, 'chair_side_stretcher', 'metal', g);
        for (const yy of [-.19, .19]) cyl(sx * .2, yy, 0, .014, .016, M.black, 'chair_glide', 'plastic', g, .014, 10); }
      bar([-.2, .19, .16], [.2, .19, .16], T * .8, M.chrome, 'chair_back_stretcher', 'metal', g); bar([-.2, -.19, .16], [.2, -.19, .16], T * .8, M.chrome, 'chair_front_stretcher', 'metal', g);
      if (o.program) { const pr = box(-.09, .07, -.12, .1, SH, SH + .006, toon(o.program), 'chair_program', 'plaster', g, false); pr.rotation.y = rr(-.4, .4); }
      return g; },
    // wooden lectern with a gooseneck microphone and a water jug + glass
    podium(x, y, z = 0, yaw = 0, parent = scene) { const g = grp(x, y, z, yaw, 'podium', parent); box(-.38, .38, -.26, .26, 0, 1.02, M.walnut, 'podium_body', 'wood', g); box(-.44, .44, -.34, .3, 1.02, 1.08, M.walnutL, 'podium_top', 'wood', g); box(-.3, .3, -.27, -.25, .3, .9, M.walnutL, 'podium_front_panel', 'wood', g);
      const emb = decal(0, -.28, .62, .5, .26, sign(['DR. FOX'], 512, 256, { bg: PAL.cream, border: PAL.brass, bw: 14, px: 96 }), 0, 'podium_namecard', g); bar([-.12, -.1, 1.08], [-.12, -.1, 1.25], .012, M.black, 'mic_stem', 'metal', g); bar([-.12, -.1, 1.25], [-.1, -.28, 1.38], .009, M.chrome, 'mic_gooseneck', 'metal', g);
      add(new THREE.SphereGeometry(.035, 12, 10), M.black, 'mic_head', 'metal', V(-.1, -.29, 1.39), g); cyl(.24, -.05, 1.08, 1.3, .06, M.glass, 'water_jug', 'glass', g, .045); cyl(.13, -.12, 1.08, 1.18, .03, M.glass, 'water_glass', 'glass', g); return g; },
    // rolling chalkboard on a steel A-frame: board centre height zc; returns { g, tex, mesh }
    rollingBoard(x, y, z, yaw, w, h, zc, draw, parent = scene) { const g = grp(x, y, z, yaw, 'chalkboard', parent), tex = boardTex(draw); box(-w / 2 - .06, w / 2 + .06, -.04, .04, zc - h / 2 - .06, zc + h / 2 + .06, M.walnut, 'board_frame', 'wood', g);
      const m = add(new THREE.PlaneGeometry(w, h), toon('#ffffff', { map: tex }), 'board_surface', 'plaster', V(0, -.045, zc), g, false);   // a plane faces three +Z = plan -Y = the front
      box(-w / 2, w / 2, -.12, .02, zc - h / 2 - .1, zc - h / 2 - .06, M.walnutL, 'board_tray', 'wood', g); for (const sx of [-1, 1]) { bar([sx * (w / 2 + .1), -.35, 0], [sx * (w / 2 + .1), 0, zc + h / 2], .02, M.steel, 'board_leg_front', 'metal', g); bar([sx * (w / 2 + .1), .35, 0], [sx * (w / 2 + .1), 0, zc + h / 2], .02, M.steel, 'board_leg_back', 'metal', g);
        for (const yy of [-.35, .35]) add(new THREE.SphereGeometry(.04, 10, 8), M.black, 'board_caster', 'metal', V(sx * (w / 2 + .1), yy, .04), g); }
      box(-.3, -.1, -.13, -.07, zc - h / 2 - .1, zc - h / 2 - .07, toon('#f6f3ea'), 'chalk_stick', 'plaster', g); box(.2, .45, -.14, -.06, zc - h / 2 - .1, zc - h / 2 - .05, toon('#7a5a3a'), 'board_eraser', 'wood', g); return { g, tex, mesh: m }; },
    // wall board (fixed to a wall at local y = 0, front -Y)
    wallBoard(x, y, z, yaw, w, h, draw, parent = scene) { const g = grp(x, y, z, yaw, 'wall_board', parent), tex = boardTex(draw); box(-w / 2 - .05, w / 2 + .05, -.03, 0, -h / 2 - .05, h / 2 + .05, M.walnutL, 'wallboard_frame', 'wood', g); const m = add(new THREE.PlaneGeometry(w, h), toon('#ffffff', { map: tex }), 'wallboard_surface', 'plaster', V(0, -.035, 0), g, false); box(-w / 2, w / 2, -.1, 0, -h / 2 - .06, -h / 2 - .03, M.walnutL, 'wallboard_tray', 'wood', g); return { g, tex, mesh: m }; },
    // round wall clock (face at local y = 0, front -Y); returns { g, set(minutes) }
    clock(x, y, z, yaw, r = .22, parent = scene) { const g = grp(x, y, z, yaw, 'clock', parent); const face = cnv(512, 512, (c, w, h) => { c.fillStyle = '#f8f3e6'; c.beginPath(); c.arc(256, 256, 250, 0, 7); c.fill(); c.fillStyle = PAL.ink; c.font = FONT('bold', 64); c.textAlign = 'center'; c.textBaseline = 'middle'; for (let i = 1; i <= 12; i++) { const a = i / 12 * 6.283 - Math.PI / 2; c.fillText(String(i), 256 + Math.cos(a) * 195, 256 + Math.sin(a) * 195); }
        for (let i = 0; i < 60; i++) { const a = i / 60 * 6.283; c.fillRect(256 + Math.cos(a) * 232 - 2, 256 + Math.sin(a) * 232 - 2, i % 5 ? 4 : 8, i % 5 ? 4 : 8); } }, false);
      const rim = add(new THREE.TorusGeometry(r, .025, 10, 40), M.brass, 'clock_rim', 'metal', V(0, -.02, 0), g); const fm = add(new THREE.CircleGeometry(r, 40), toon('#ffffff', { map: face }), 'clock_face', 'plaster', V(0, -.025, 0), g, false);
      const hand = (L, wd, name) => { const p = new THREE.Group(); p.position.copy(V(0, -.04, 0)); g.add(p); const m = add(new THREE.BoxGeometry(wd, L, .008), M.ink, name, 'metal', new THREE.Vector3(0, L / 2 - .02, 0), p, false); return p; };
      const hm = hand(r * .55, .024, 'clock_hour'), mm = hand(r * .85, .016, 'clock_minute'), sm = hand(r * .9, .006, 'clock_second'); sm.children[0].material = toon('#c8622a');
      const set = (min, sec = 0) => { mm.rotation.z = -min / 60 * 6.283; hm.rotation.z = -min / 720 * 6.283; sm.rotation.z = -sec / 60 * 6.283; }; set(8 * 60 + 2); return { g, set }; },
    // double doors in a wall (wall plane at local y = 0); leaves swing toward -Y by open (0..1); returns { g, open(k) }
    doubleDoor(x, y, z, yaw, w = 1.8, h = 2.3, col = PAL.walnutL, parent = scene) { const g = grp(x, y, z, yaw, 'double_doors', parent); const mat = TM(TEX.wood(col), '#ffffff', .8);
      box(-w / 2 - .1, -w / 2, -.08, .08, 0, h + .1, M.walnut, 'door_jamb_l', 'wood', g); box(w / 2, w / 2 + .1, -.08, .08, 0, h + .1, M.walnut, 'door_jamb_r', 'wood', g); box(-w / 2 - .1, w / 2 + .1, -.08, .08, h, h + .12, M.walnut, 'door_head', 'wood', g);
      const leaves = [-1, 1].map(sx => { const piv = new THREE.Group(); piv.position.copy(V(sx * w / 2, 0, 0)); g.add(piv); const L = w / 2 - .01; box(-sx * L, 0, -.025, .025, 0, h, mat, 'door_leaf', 'wood', piv).position.x = -sx * L / 2;
        const pl = box(-sx * (L - .06), -sx * (L - .3), -.05, -.03, 1.0, 1.35, M.brass, 'door_push_plate', 'metal', piv); pl.position.x = -sx * (L - .18); const win = box(-sx * (L - .12), -sx * .12, -.035, .035, 1.5, 2.0, M.glass, 'door_window', 'glass', piv); win.position.x = -sx * L / 2; return { piv, sx }; });
      const open = k => { for (const { piv, sx } of leaves) piv.rotation.y = sx * k * 1.45; }; open(0); return { g, open }; },
    // venetian-blind window in a wall (light comes through gaps): returns the group
    blinds(x, y, z, yaw, w, h, parent = scene) { const g = grp(x, y, z, yaw, 'window_blinds', parent); box(-w / 2 - .06, w / 2 + .06, -.06, .06, -.06, h + .06, toon(PAL.cream), 'window_frame', 'wood', g, false);
      const n = Math.round(h / .055); for (let i = 0; i < n; i++) { const sl = box(-w / 2, w / 2, -.08, -.04, h - (i + .5) * h / n - .012, h - (i + .5) * h / n + .012, toon('#efe0b8'), 'blind_slat', 'plaster', g, true); sl.rotation.x = .5; }
      bar([-w / 2 + .1, -.09, 0], [-w / 2 + .1, -.09, h], .004, M.cream, 'blind_cord', 'cloth', g); return g; },
    // 1970 TV on a rolling cart, screen faces local -Y; returns { g, screen, tex, draw(fn) }
    tvCart(x, y, yaw, o = {}, parent = scene) { const g = grp(x, y, 0, yaw, 'tv_cart', parent), sc = o.scale || 1, cz = .82 * sc;
      for (const sx of [-1, 1]) for (const sy of [-1, 1]) bar([sx * .32 * sc, sy * .24 * sc, .06], [sx * .32 * sc, sy * .24 * sc, cz], .015, M.chrome, 'cart_leg', 'metal', g); box(-.36 * sc, .36 * sc, -.28 * sc, .28 * sc, cz - .03, cz, M.black, 'cart_top', 'metal', g); box(-.34 * sc, .34 * sc, -.26 * sc, .26 * sc, .3, .33, M.black, 'cart_shelf', 'metal', g);
      for (const sx of [-1, 1]) for (const sy of [-1, 1]) add(new THREE.SphereGeometry(.05, 10, 8), M.black, 'cart_wheel', 'metal', V(sx * .32 * sc, sy * .24 * sc, .05), g);
      const tw = .62 * sc, th = .5 * sc, td = .44 * sc, tz = cz; box(-tw / 2, tw / 2, -td / 2, td / 2, tz, tz + th, TM(TEX.wood(PAL.walnut), '#ffffff', .6), 'tv_cabinet', 'wood', g); box(-tw / 2 + .03, tw / 2 - .03, -td / 2 - .012, -td / 2, tz + .03, tz + th - .03, toon('#3a3438'), 'tv_bezel', 'metal', g);
      const tex = cnv(640, 480, () => { }, false), sw = tw * .66, sh = th * .74; const screen = add(new THREE.PlaneGeometry(sw, sh), basic('#ffffff', { map: tex, toneMapped: false }), 'tv_screen_lens', 'lamp', V(-tw * .1, -td / 2 - .016, tz + th / 2), g, false);
      for (let i = 0; i < 2; i++) add(new THREE.CylinderGeometry(.025 * sc, .025 * sc, .02, 14), M.chrome, 'tv_knob', 'metal', V(tw * .36, -td / 2 - .02, tz + th * (.62 - i * .22)), g).rotation.x = Math.PI / 2;
      bar([-.08 * sc, 0, tz + th], [-.28 * sc, .05, tz + th + .32 * sc], .005, M.chrome, 'tv_antenna', 'metal', g); bar([.08 * sc, 0, tz + th], [.3 * sc, .05, tz + th + .3 * sc], .005, M.chrome, 'tv_antenna', 'metal', g);
      const draw = fn => { const c = tex.userData.canvas, x2 = c.getContext('2d'); fn(x2, c.width, c.height); tex.needsUpdate = true; }; return { g, screen, tex, draw, centre: [x, y, tz + th / 2] }; },
    // steel office desk
    desk(x, y, yaw, w = 1.5, d = .75, col = '#7d8a80', parent = scene) { const g = grp(x, y, 0, yaw, 'desk', parent), m = toon(col); box(-w / 2, w / 2, -d / 2, d / 2, .72, .76, toon('#5f6a62'), 'desk_top', 'metal', g); box(-w / 2, -w / 2 + .45, -d / 2 + .02, d / 2, 0, .72, m, 'desk_pedestal', 'metal', g);
      for (let i = 0; i < 3; i++) { box(-w / 2 + .03, -w / 2 + .42, -d / 2, -d / 2 + .02, .06 + i * .22, .24 + i * .22, toon('#8f9c92'), 'desk_drawer', 'metal', g); box(-w / 2 + .17, -w / 2 + .28, -d / 2 - .02, -d / 2, .17 + i * .22, .19 + i * .22, M.chrome, 'drawer_handle', 'metal', g); }
      box(w / 2 - .05, w / 2, -d / 2 + .02, d / 2, 0, .72, m, 'desk_leg_panel', 'metal', g); box(-w / 2 + .45, w / 2, d / 2 - .03, d / 2, .3, .72, m, 'desk_modesty', 'metal', g); return g; },
    typewriter(x, y, z, yaw, parent = scene) { const g = grp(x, y, z, yaw, 'typewriter', parent); box(-.2, .2, -.16, .14, 0, .1, toon('#4f6e6a'), 'tw_body', 'metal', g); box(-.18, .18, -.18, -.02, .02, .07, toon('#2c2a30'), 'tw_keys', 'metal', g); cyl(0, .1, .14, .14, .04, M.black, 'tw_platen', 'metal', g).rotation.z = Math.PI / 2;
      const pl = g.children[g.children.length - 1]; pl.rotation.set(0, 0, Math.PI / 2); box(-.12, .12, .08, .1, .12, .34, toon('#fbf8ef'), 'tw_paper', 'plaster', g); bar([.22, .1, .14], [.3, .06, .2], .008, M.chrome, 'tw_return_lever', 'metal', g); return g; },
    phone(x, y, z, yaw, col = PAL.mustard, parent = scene) { const g = grp(x, y, z, yaw, 'rotary_phone', parent); box(-.1, .1, -.1, .1, 0, .07, toon(col), 'phone_body', 'plastic', g); cyl(0, -.02, .07, .075, .055, toon('#f4efe2'), 'phone_dial', 'plastic', g); box(-.11, .11, -.03, .03, .08, .12, toon(col), 'phone_handset', 'plastic', g); return g; },
    mug(x, y, z, col = PAL.orange, parent = scene) { const g = grp(x, y, z, 0, 'mug', parent); cyl(0, 0, 0, .1, .04, toon(col), 'mug_body', 'plastic', g); add(new THREE.TorusGeometry(.025, .008, 6, 12), toon(col), 'mug_handle', 'plastic', V(.045, 0, .05), g).rotation.x = Math.PI / 2; return g; },
    cabinet(x, y, yaw, col = PAL.avocado, parent = scene) { const g = grp(x, y, 0, yaw, 'filing_cabinet', parent); box(-.24, .24, -.3, .3, 0, 1.32, toon(col), 'cabinet_body', 'metal', g); for (let i = 0; i < 4; i++) { box(-.21, .21, -.31, -.3, .05 + i * .32, .34 + i * .32, toon('#9aac52'), 'cabinet_drawer', 'metal', g); box(-.06, .06, -.33, -.31, .26 + i * .32, .29 + i * .32, M.chrome, 'cabinet_handle', 'metal', g); } return g; },
    books(x, y, z, yaw, n = 8, parent = scene) { const g = grp(x, y, z, yaw, 'books', parent), cols = [PAL.orange, PAL.mustard, PAL.avocado, PAL.teal, PAL.walnutL, PAL.cream, '#7a3a2a', '#3a4a5a']; let xx = -n * .025; for (let i = 0; i < n; i++) { const t = rr(.03, .06), h = rr(.2, .28); box(xx, xx + t, -.1, .1, 0, h, toon(cols[(i * 3) % cols.length]), 'book', 'plaster', g); xx += t + .004; } return g; },
    frame(x, y, z, yaw, w, h, tex, parent = scene) { const g = grp(x, y, z, yaw, 'picture_frame', parent); box(-w / 2 - .03, w / 2 + .03, -.02, 0, -h / 2 - .03, h / 2 + .03, M.walnut, 'frame_border', 'wood', g, false); const m = add(new THREE.PlaneGeometry(w, h), toon('#ffffff', { map: tex }), 'frame_picture', 'plaster', V(0, -.022, 0), g, false); return g; },
    plant(x, y, z = 0, k = 1, parent = scene) { const g = grp(x, y, z, 0, 'plant', parent); cyl(0, 0, 0, .3 * k, .16 * k, toon(PAL.orange), 'plant_pot', 'plaster', g, .2 * k); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283, l = rr(.35, .6) * k; const lf = add(new THREE.SphereGeometry(.09 * k, 8, 6), toon(jit('#4f7a3a', 1)), 'plant_leaf', 'foliage', V(Math.cos(a) * .14 * k, Math.sin(a) * .14 * k, .3 * k + l * .6), g); lf.scale.set(1, 3, .6); lf.rotation.z = Math.cos(a) * .6; lf.rotation.x = Math.sin(a) * .6; } return g; },
    lampShade(x, y, z, col = '#ffe2a8', parent = scene) { const g = grp(x, y, z, 0, 'ceiling_lamp', parent); add(new THREE.CylinderGeometry(.18, .32, .26, 20, 1, true), toon(PAL.orange, { side: THREE.DoubleSide }), 'lamp_shade', 'cloth', V(0, 0, 0), g, false); add(new THREE.SphereGeometry(.07, 12, 10), basic(col), 'lamp_globe', 'lamp', V(0, 0, -.06), g, false); bar([0, 0, .13], [0, 0, .9], .006, M.black, 'lamp_cord', 'metal', g); return g; },
    // soft light cone (stage spot), additive; apex at a, pointing to b, radius at b
    cone(a, b, r, col = '#ffc27a', op = .12, name = 'spot_cone', parent = scene) { const A = V(...a), Bv = V(...b), d = Bv.clone().sub(A), L = d.length(); const gm = new THREE.ConeGeometry(r, L, 32, 1, true); gm.translate(0, -L / 2, 0);
      const tex = cnv(8, 128, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(.25, 'rgba(255,255,255,.9)'); gr.addColorStop(1, 'rgba(255,255,255,.25)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }, false);
      const m = new THREE.Mesh(gm, new THREE.MeshBasicMaterial({ color: col, map: tex, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.FrontSide, toneMapped: false, fog: false })); m.name = name; m.userData.noExport = true; m.position.copy(A); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), d.normalize()); parent.add(m); return m; },
    glow(p, sz, col, op = .5, parent = scene) { const tex = F._gt || (F._gt = cnv(64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.35, 'rgba(255,255,255,.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); }, false));
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: col, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, toneMapped: false })); sp.position.copy(V(...p)); sp.scale.setScalar(sz); sp.userData.noExport = true; (parent || scene).add(sp); return sp; },
  };
  // room shell: floor, 4 walls (inside faces), ceiling. o = { x0, x1, y0, y1, h, floor, walls: {n,s,e,w} (materials), ceil }
  const room = (o) => { const t = .12, { x0, x1, y0, y1, h } = o; box(x0 - t, x1 + t, y0 - t, y1 + t, -t, 0, o.floor, 'floor', 'ground', scene, false);
    const W = o.walls || {}, wm = k => W[k] || W.all; if (wm('n')) box(x0 - t, x1 + t, y1, y1 + t, 0, h, wm('n'), 'wall_n', 'plaster', scene, false); if (wm('s')) box(x0 - t, x1 + t, y0 - t, y0, 0, h, wm('s'), 'wall_s', 'plaster', scene, false);
    if (wm('e')) box(x1, x1 + t, y0, y1, 0, h, wm('e'), 'wall_e', 'plaster', scene, false); if (wm('w')) box(x0 - t, x0, y0, y1, 0, h, wm('w'), 'wall_w', 'plaster', scene, false); if (o.ceil) box(x0 - t, x1 + t, y0 - t, y1 + t, h, h + t, o.ceil, 'ceiling', 'plaster', scene, false); };
  // move the kit's sun (one directional light with shadows) onto this room: from dir, aimed at centre, shadow box half-size
  const aimSun = (centre, dir, half = 9, intensity = null, color = null) => { let sun = null; scene.traverse(o => { if (o.isDirectionalLight && !sun) sun = o; }); if (!sun) return null; const c = V(...centre), d = new THREE.Vector3(...B2T(dir).toArray()).normalize();
    sun.target.position.copy(c); scene.add(sun.target); sun.position.copy(c.clone().add(d.multiplyScalar(30))); Object.assign(sun.shadow.camera, { left: -half, right: half, top: half, bottom: -half, near: 1, far: 80 }); sun.shadow.camera.updateProjectionMatrix(); if (intensity != null) sun.intensity = intensity; if (color) sun.color.set(color); return sun; };
  const hideSky = () => scene.children.forEach(o => { if (o.isMesh && o.geometry && o.geometry.parameters && o.geometry.parameters.radius === 400) o.visible = false; });
  const point = (p, col, I, dist = 12, shadow = false, name = 'practical_light') => { const l = new THREE.PointLight(col, I, dist, 1.6); l.position.copy(V(...p)); l.name = name; l.castShadow = shadow; if (shadow) { l.shadow.mapSize.set(1024, 1024); l.shadow.bias = -.002; } scene.add(l); return l; };
  const spot = (p, aim, col, I, ang = .35, pen = .5, dist = 30, shadow = true, name = 'spot_light') => { const l = new THREE.SpotLight(col, I, dist, ang, pen, 1.2); l.position.copy(V(...p)); l.target.position.copy(V(...aim)); scene.add(l.target); l.castShadow = shadow; if (shadow) { l.shadow.mapSize.set(2048, 2048); l.shadow.bias = -.0015; } l.name = name; scene.add(l); return l; };
  // events -> state: place.events [{ f0, f1, obj, from, to }] eased (smootherstep), the last value held; place.state = defaults
  const states = (pl, DEF = {}) => { const evs = (pl.events || []).slice().sort((a, b) => a.f0 - b.f0), by = {}; for (const e of evs) (by[e.obj] ||= []).push(e); const base = { ...DEF, ...(pl.state || {}) };
    const sm = u => { u = Math.max(0, Math.min(1, u)); return u * u * u * (u * (6 * u - 15) + 10); };
    const val = (k, f) => { const L = by[k]; if (!L) return base[k]; let v = L[0].from ?? base[k]; for (const e of L) { if (f < e.f0) break; if (f >= e.f1) { v = e.to; continue; } const u = e.f1 > e.f0 ? sm((f - e.f0) / (e.f1 - e.f0)) : 1; v = typeof e.from === 'number' ? e.from + (e.to - e.from) * u : (u < .5 ? e.from : e.to); break; } return v; };
    return f => { const o = {}; for (const k of new Set([...Object.keys(base), ...Object.keys(by)])) o[k] = val(k, f); return o; }; };
  return { scene, V, rnd, rr, jit, cnv, TEX, TM, M, F, add, box, bar, cyl, grp, plane, decal, sign, chalk, boardTex, room, aimSun, hideSky, point, spot, states, basic, toon, REL, MET, PAL };
}

// the nonsense on the hall board, in stages (0 = clean, 1 = the lecture's board, 2 = after the questions: more loops, "SEE?")
export function drawNonsense(g, w, h, C, stage = 1) {
  if (stage <= 0) return;
  C.text(g, 'GAMOTHETIC?', 70, 110, 92, -.04);
  C.spiral(g, 1180, 260, 18, 150, 2.6, 8);
  C.loop(g, 120, 330, 760, 300, 120, 8);
  C.text(g, '∫ x² dy  =  ZEBRA', 90, 470, 78, .02);
  C.duck(g, 1120, 620, 1.25, 8);
  C.text(g, 'ego ⇄ ergo ⇄ ego', 520, 640, 62, -.03);
  C.line(g, [[960, 470], [1000, 520], [1060, 560]], 7); C.arrowHead(g, 1060, 560, .6, 26, 7);
  C.text(g, 'Σ (meaning) → 0 ?', 640, 200, 66, .03);
  C.line(g, [[60, 760], [900, 760]], 5);
  if (stage >= 2) { C.loop(g, 420, 560, 900, 420, 150, 8); C.text(g, 'SEE?', 1300, 470, 96, -.1); C.text(g, 'FLUMMOXIMATION', 120, 720, 58, 0); C.spiral(g, 300, 600, 10, 70, 2, 6, false); }
}

// what a TV shows (drawn on its canvas each frame): kind 'lecture' (the actor on the hall stage, arms moving), 'roast' (the cooking show), 'off'
export function drawTV(g, w, h, kind, t, o = {}) {
  const scan = () => { g.globalAlpha = .12; g.fillStyle = '#000'; for (let y = 0; y < h; y += 4) g.fillRect(0, y, w, 1.5); g.globalAlpha = 1; const gr = g.createRadialGradient(w / 2, h / 2, h * .2, w / 2, h / 2, h * .8); gr.addColorStop(0, 'rgba(255,255,255,.08)'); gr.addColorStop(1, 'rgba(0,0,0,.55)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); };
  if (kind === 'off') { g.fillStyle = '#20262a'; g.fillRect(0, 0, w, h); scan(); return; }
  if (kind === 'lecture') {
    g.fillStyle = '#3a2416'; g.fillRect(0, 0, w, h); const sp = g.createRadialGradient(w * .45, h * .55, 10, w * .45, h * .55, h * .7); sp.addColorStop(0, 'rgba(255,200,120,.95)'); sp.addColorStop(1, 'rgba(255,170,90,0)'); g.fillStyle = sp; g.fillRect(0, 0, w, h);
    g.fillStyle = '#2f5a44'; g.fillRect(w * .52, h * .18, w * .4, h * .34); g.strokeStyle = '#f4f1e6'; g.lineWidth = 4; g.beginPath(); for (let i = 0; i < 60; i++) { const a = i / 60 * 12, r = 4 + i * .9; g.lineTo(w * .74 + Math.cos(a) * r, h * .34 + Math.sin(a) * r * .7); } g.stroke(); g.font = 'bold 30px "DejaVu Sans", sans-serif'; g.fillStyle = '#f4f1e6'; g.fillText('ZEBRA?', w * .55, h * .25);
    const cx = w * .4, a = Math.sin(t * 5.2) * .7 + (o.big ? .5 : 0), a2 = Math.sin(t * 4.1 + 1) * .8;
    g.strokeStyle = '#2a1a1f'; g.lineCap = 'round'; g.lineWidth = 12; g.beginPath(); g.moveTo(cx - 40, h * .62); g.lineTo(cx - 40 - Math.cos(a) * 110, h * .62 - Math.sin(a) * 110 - 40); g.moveTo(cx + 40, h * .62); g.lineTo(cx + 40 + Math.cos(a2) * 110, h * .62 - Math.sin(a2) * 110 - 40); g.stroke();
    g.fillStyle = '#7a5636'; g.beginPath(); g.ellipse(cx, h * .72, 58, 80, 0, 0, 7); g.fill(); g.strokeStyle = '#2a1a1f'; g.lineWidth = 6; g.stroke(); g.fillStyle = '#c4122f'; g.beginPath(); g.moveTo(cx, h * .6); g.lineTo(cx - 18, h * .58); g.lineTo(cx - 18, h * .63); g.closePath(); g.moveTo(cx, h * .6); g.lineTo(cx + 18, h * .58); g.lineTo(cx + 18, h * .63); g.closePath(); g.fill();
    g.fillStyle = '#ffffff'; g.beginPath(); g.arc(cx, h * .45, 62, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#c9c6c0'; g.beginPath(); g.arc(cx, h * .43, 64, Math.PI * 1.05, Math.PI * 1.95); g.fill(); g.strokeStyle = '#2a1a1f'; g.lineWidth = 5; g.strokeRect(cx - 44, h * .45 - 14, 36, 24); g.strokeRect(cx + 8, h * .45 - 14, 36, 24); g.beginPath(); g.arc(cx, h * .5, 16, .2, Math.PI - .2); g.stroke();
    g.fillStyle = '#6b4429'; g.fillRect(0, h * .86, w, h * .14); scan(); return; }
  if (kind === 'roast') {
    g.fillStyle = '#f6d9c0'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 40) for (let y = 0; y < h * .5; y += 40) { g.fillStyle = (x + y) % 80 ? '#cfe8e0' : '#f6efd8'; g.fillRect(x + 2, y + 2, 36, 36); }
    g.fillStyle = '#8a9a44'; g.fillRect(0, h * .62, w, h * .38); const cx = w / 2, cy = h * .6; g.fillStyle = '#9aa4aa'; g.beginPath(); g.ellipse(cx, cy + 30, 200, 50, 0, 0, 7); g.fill();
    const gr = g.createRadialGradient(cx - 30, cy - 40, 10, cx, cy, 160); gr.addColorStop(0, '#ffd27a'); gr.addColorStop(.6, '#c8622a'); gr.addColorStop(1, '#7a3416'); g.fillStyle = gr; g.beginPath(); g.ellipse(cx, cy, 150, 90, 0, 0, 7); g.fill(); g.strokeStyle = '#2a1a1f'; g.lineWidth = 6; g.stroke();
    g.globalAlpha = .55; g.strokeStyle = '#ffffff'; g.lineWidth = 8; for (let i = 0; i < 3; i++) { g.beginPath(); const x = cx - 60 + i * 60, ph = t * 2 + i; g.moveTo(x, cy - 100); g.bezierCurveTo(x + 30 * Math.sin(ph), cy - 150, x - 30 * Math.sin(ph), cy - 190, x + 10, cy - 240); g.stroke(); } g.globalAlpha = 1;
    g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.arc(cx - 70, cy - 40, 12 + 4 * Math.sin(t * 6), 0, 7); g.fill(); scan(); return; }
}
