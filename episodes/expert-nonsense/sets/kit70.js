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
import { makeArt } from './art70.js';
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
  const decal = (x, y, z, w, h, tex, yawDeg, name, parent = scene, lit = true, role = 'plaster') => { const g = grp(x, y, z, yawDeg, name + '_g', parent); const mat = lit ? toon('#ffffff', { map: tex, transparent: true }) : basic('#ffffff', { map: tex, transparent: true, toneMapped: false }); mat.polygonOffset = true; mat.polygonOffsetFactor = -2; mat.polygonOffsetUnits = -4;   // labels, notes, posters: always drawn over the surface they lie on (no depth flicker)
    const m = plane(w, h, mat, name, role, g); return m; };
  // ---------- painted textures ----------
  const TEX = {
    panels: (base = PAL.walnut) => cnv(512, 512, (g, w, h) => { const n = 4, sw = w / n; for (let i = 0; i < n; i++) { g.fillStyle = jit(base, 1.2); g.fillRect(i * sw, 0, sw, h); g.strokeStyle = 'rgba(30,14,6,.25)'; g.lineWidth = 1.2;
        for (let k = 0; k < 9; k++) { g.beginPath(); let x = i * sw + rr(4, sw - 4); g.moveTo(x, 0); for (let y = 0; y <= h; y += 24) { x += rr(-2, 2); g.lineTo(x, y); } g.stroke(); }
        g.fillStyle = 'rgba(20,8,2,.7)'; g.fillRect(i * sw, 0, 4, h); g.fillStyle = 'rgba(255,220,180,.10)'; g.fillRect(i * sw + 4, 0, 3, h); } mottle(g, w, h, 160, ['#3a2010', '#a8784e'], 6, 40, .08); }),
    // 2026-12-17 (CB: the target rings looked bad): a 1970s hotel carpet, a diamond trellis with double borders, a four-point star where the
    // lines cross and a small medallion in each diamond, over the pile mottle. Tiles seamlessly (every motif drawn with its wrapped copies).
    carpet: (a = PAL.orange, b = PAL.orangeD, c = PAL.mustard) => cnv(512, 512, (g, w, h) => { g.fillStyle = a; g.fillRect(0, 0, w, h); mottle(g, w, h, 2600, [b, jit(a, 2), '#e08a4a'], 1, 3, .5);
        const S = 128, wrap = fn => { for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) { g.save(); g.translate(dx, dy); fn(); g.restore(); } };
        wrap(() => { g.lineCap = 'round'; for (let k = -8; k <= 8; k++) for (const [col, lw, al, off] of [[b, 11, .45, 0], [c, 4, .7, 0], [c, 2, .45, 9], [c, 2, .45, -9]]) { g.strokeStyle = col; g.lineWidth = lw; g.globalAlpha = al; g.beginPath(); g.moveTo(k * S + off, 0); g.lineTo(k * S + off + h, h); g.moveTo(k * S + off, h); g.lineTo(k * S + off + h, 0); g.stroke(); } });
        g.globalAlpha = 1; for (let y = 0; y < h; y += S) for (let x = 0; x < w; x += S) wrap(() => { // star at the crossing, medallion in the diamond
          g.fillStyle = c; g.globalAlpha = .8; g.beginPath(); for (let k = 0; k < 8; k++) { const r = k % 2 ? 7 : 20, an = k * Math.PI / 4; g.lineTo(x + Math.cos(an) * r, y + Math.sin(an) * r); } g.closePath(); g.fill();
          const mx = x + S / 2, my = y + S / 2; g.globalAlpha = .55; g.fillStyle = b; g.beginPath(); g.ellipse(mx, my, 22, 22, 0, 0, 7); g.fill(); g.globalAlpha = .75; g.fillStyle = c; for (let k = 0; k < 4; k++) { const an = k * Math.PI / 2 + Math.PI / 4; g.beginPath(); g.ellipse(mx + Math.cos(an) * 11, my + Math.sin(an) * 11, 8, 4, an, 0, 7); g.fill(); } g.fillStyle = b; g.beginPath(); g.arc(mx, my, 4, 0, 7); g.fill(); });
        g.globalAlpha = 1; mottle(g, w, h, 1400, [b, '#000000', '#ffffff'], 1, 2.5, .12); }),
    lino: (a = PAL.lino, b = '#a8946a') => cnv(512, 512, (g, w, h) => { const n = 4, s2 = w / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = (i + j) % 2 ? jit(a, .6) : jit(b, .6); g.fillRect(i * s2, j * s2, s2, s2); } mottle(g, w, h, 900, ['#ffffff', '#5a4a30'], 2, 9, .08); g.strokeStyle = 'rgba(40,30,20,.25)'; for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * s2, 0); g.lineTo(i * s2, h); g.moveTo(0, i * s2); g.lineTo(w, i * s2); g.stroke(); } }),
    // 2026-12-17 (CB: "the walls design was ass"): real 1970s papers instead of target rings. style 'ogee' (hotel): a gold ogee trellis on
    // cream with a small four-petal flower in every onion, faint stripe ground; style 'flower' (home): printed flower-power daisies, slightly
    // off-register outlines, leaves and dots. Both: paper grain, and a seam with a hair of shadow where two strips meet (every tile = one strip).
    wallpaper: (a = '#e9cf98', b = PAL.orange, c = PAL.walnutL, style = 'ogee') => cnv(1024, 1024, (g, w, h) => { g.fillStyle = a; g.fillRect(0, 0, w, h);
        const wrap = fn => { for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) { g.save(); g.translate(dx, dy); fn(); g.restore(); } };
        if (style === 'ogee') { g.globalAlpha = .06; g.fillStyle = c; for (let x = 0; x < w; x += 16) g.fillRect(x, 0, 6, h);
          const cw = w / 4, ch = h / 3, A = cw * .5; g.lineCap = 'round';
          for (const [col, lw, al, sx] of [[c, 22, .3, 4], [b, 13, .95, 0], [a, 3, .7, 0]]) wrap(() => { g.strokeStyle = col; g.lineWidth = lw; g.globalAlpha = al; for (let k = 0; k <= 4; k++) for (const sg of [-1, 1]) { g.beginPath(); for (let y = -ch; y <= h + ch; y += 6) { const x = k * cw + sg * A * Math.sin(y / ch * Math.PI) + sx; y === -ch ? g.moveTo(x, y + sx) : g.lineTo(x, y + sx); } g.stroke(); } });
          g.globalAlpha = 1; for (let k = 0; k < 4; k++) for (let j = 0; j < 3; j++) wrap(() => { const x = k * cw + cw / 2, y = j * ch + ch / 2; // flower in the onion
            g.fillStyle = b; g.globalAlpha = .9; for (let q = 0; q < 8; q++) { const an = q * Math.PI / 4, L = q % 2 ? 26 : 44; g.beginPath(); g.ellipse(x + Math.cos(an) * L * .6, y + Math.sin(an) * L * .75, q % 2 ? 9 : 14, L * .5, an + Math.PI / 2, 0, 7); g.fill(); }
            g.fillStyle = c; g.beginPath(); g.arc(x, y, 14, 0, 7); g.fill(); g.fillStyle = b; for (const [dx, dy] of [[0, -ch / 2], [0, ch / 2]]) { g.beginPath(); g.ellipse(x - cw / 2 + dx, y + dy, 16, 22, 0, 0, 7); g.fill(); } }); }
        else { const P = [[150, 170, 1], [520, 120, .8], [860, 230, 1.1], [330, 470, .9], [700, 560, 1.15], [120, 740, .85], [960, 700, .75], [450, 880, 1], [820, 960, .7]];
          wrap(() => { for (const [x, y, k] of P) { g.fillStyle = c; g.globalAlpha = .55; for (const sg of [-1, 1]) { g.beginPath(); g.ellipse(x + sg * 92 * k, y + 70 * k, 46 * k, 16 * k, sg * .7, 0, 7); g.fill(); } } });
          wrap(() => { for (const [x, y, k] of P) { const R = 78 * k; g.globalAlpha = 1; g.fillStyle = b; for (let q = 0; q < 8; q++) { const an = q * Math.PI / 4; g.beginPath(); g.ellipse(x + Math.cos(an) * R * .62, y + Math.sin(an) * R * .62, R * .42, R * .2, an, 0, 7); g.fill(); }
            g.strokeStyle = PAL.walnutD; g.lineWidth = 4; g.globalAlpha = .55; for (let q = 0; q < 8; q++) { const an = q * Math.PI / 4; g.beginPath(); g.ellipse(x + 4 + Math.cos(an) * R * .62, y + 3 + Math.sin(an) * R * .62, R * .42, R * .2, an, 0, 7); g.stroke(); }
            g.globalAlpha = 1; g.fillStyle = c; g.beginPath(); g.arc(x, y, R * .28, 0, 7); g.fill(); g.fillStyle = a; g.beginPath(); g.arc(x, y, R * .12, 0, 7); g.fill(); }
            g.fillStyle = c; g.globalAlpha = .5; for (const [x, y] of [[330, 250], [640, 330], [90, 420], [520, 720], [880, 470], [260, 600], [620, 930], [960, 860], [380, 60]]) { g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); } }); }
        g.globalAlpha = 1; mottle(g, w, h, 1500, ['#ffffff', '#6a5030'], 1, 4, .07); mottle(g, w, h, 120, ['#ffffff', '#8a6a40'], 20, 60, .035);
        const sm = g.createLinearGradient(0, 0, 10, 0); sm.addColorStop(0, 'rgba(60,40,20,.28)'); sm.addColorStop(1, 'rgba(60,40,20,0)'); g.fillStyle = sm; g.fillRect(0, 0, 10, h); g.fillStyle = 'rgba(255,250,235,.25)'; g.fillRect(w - 3, 0, 3, h); }),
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
  // green chalkboard surface with a drawing callback (draw(g, w, h, chalk)); returns the texture so a set can redraw it (live strokes).
  // 2026-12-17 (CB: "the board was flickering"): every board is drawn from the SAME seed, so a redraw (live strokes) repeats the slate, its
  // smudges and every chalk wobble exactly and only the new strokes appear; the chalk goes on a layer that gets grain (dry chalk on slate:
  // specks knocked out) and a soft dust halo under it, so strokes read as chalk, not as flat vector lines.
  const boardTex = (draw, W = 1536, H = 832) => { const s0 = s; s = 77731; const t = cnv(W, H, (g, w, h) => { g.fillStyle = PAL.board; g.fillRect(0, 0, w, h); mottle(g, w, h, 300, [PAL.boardD, '#3a6a52', '#4e7d62'], 20, 90, .25);
      g.globalAlpha = .05; g.strokeStyle = PAL.chalk; g.lineCap = 'round'; for (let i = 0; i < 26; i++) { const x = rr(0, w), y = rr(0, h), L = rr(160, 520), a = rr(-.25, .25); g.lineWidth = rr(50, 90); g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + L * .3, y + rr(-40, 40) + L * a * .3, x + L * .7, y + rr(-40, 40) + L * a * .7, x + L, y + L * a); g.stroke(); } g.globalAlpha = 1;   // old eraser swipes
      chalk.smudge(g, w, h); if (draw) chalkLayer(g, w, h, lg => draw(lg, w, h, chalk)); }, false); s = s0; return t; };
  const chalkLayer = (g, w, h, draw) => { const L = document.createElement('canvas'); L.width = w; L.height = h; const lg = L.getContext('2d'); draw(lg);
    lg.globalCompositeOperation = 'destination-out'; for (let i = 0, n = Math.round(w * h / 16); i < n; i++) { lg.globalAlpha = rr(.25, .85); const sz = rr(1, 3.2); lg.fillRect(rr(0, w), rr(0, h), sz, sz * rr(.5, 1.4)); } lg.globalCompositeOperation = 'source-over'; lg.globalAlpha = 1;
    g.save(); g.globalAlpha = .28; g.filter = 'blur(5px)'; g.drawImage(L, 0, 0); g.restore(); g.drawImage(L, 0, 0); };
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
        bar([sx * .205, -.19, SH - .1], [sx * .205, .2, SH - .1], T, M.chrome, 'chair_seat_rail', 'metal', g); bar([sx * .2, .2, SH - .1], [sx * .2, .29, SH + .4], T, M.chrome, 'chair_post', 'metal', g);
        bar([sx * .2, -.19, .16], [sx * .2, .19, .16], T * .8, M.chrome, 'chair_seat_stretcher_side', 'metal', g);
        for (const yy of [-.19, .19]) cyl(sx * .2, yy, 0, .014, .016, M.black, 'chair_glide', 'plastic', g, .014, 10); }
      bar([-.2, .19, .16], [.2, .19, .16], T * .8, M.chrome, 'chair_back_stretcher', 'metal', g); bar([-.2, -.19, .16], [.2, -.19, .16], T * .8, M.chrome, 'chair_front_stretcher', 'metal', g);
      if (o.program) { const pr = box(-.09, .07, -.12, .1, SH, SH + .006, toon(o.program), 'chair_program', 'plaster', g, false); pr.rotation.y = rr(-.4, .4); }
      return g; },
    // 1970 hotel ballroom LECTERN (2026-12-17, CB: "the Dr. Fox thing with the microphone looks ass"): a real joinery piece. Plinth and toe
    // moulding, a carcass with fluted corner pilasters (capitals and bases), rails and two raised panels on the front (an engraved brass name
    // plate on the upper one, a brass crest medallion on the lower), raised side panels, a cove and crown under a SLOPED reading desk with a
    // paper ledge and the speaker's notes, a brass reading lamp with a green hood, a chrome gooseneck microphone at one front corner
    // (head low and to the side, so it never crosses his face) with its cable down the side, and a little side shelf with the water jug and glass.
    podium(x, y, z = 0, yaw = 0, parent = scene) { const g = grp(x, y, z, yaw, 'podium', parent), dk = toon(PAL.walnutD), W = M.walnut, WL = M.walnutL;
      box(-.47, .47, -.35, .33, 0, .05, dk, 'podium_plinth', 'wood', g); box(-.44, .44, -.32, .3, .05, .09, W, 'podium_toe_moulding', 'wood', g);
      box(-.38, .38, -.27, .26, .09, .96, W, 'podium_body', 'wood', g);
      for (const sx of [-1, 1]) { const x0 = sx * .38, x1 = sx * .31;   // fluted pilasters at the front corners, with base and capital blocks
        box(x0, x1, -.3, -.27, .14, .9, WL, 'podium_pilaster', 'wood', g); for (const f of [-.018, 0, .018]) box(sx * .345 + f - .004, sx * .345 + f + .004, -.303, -.299, .18, .86, dk, 'podium_flute', 'wood', g, false);
        box(sx * .395, sx * .295, -.315, -.27, .09, .14, WL, 'podium_pilaster_base', 'wood', g); box(sx * .395, sx * .295, -.315, -.27, .9, .94, WL, 'podium_pilaster_capital', 'wood', g);
        box(sx * .38, sx * .392, -.2, .19, .18, .86, WL, 'podium_side_panel', 'wood', g);   // raised side panel and its frame
        for (const zz of [.16, .86]) box(sx * .38, sx * .396, -.23, .22, zz - .02, zz + .02, W, 'podium_side_rail', 'wood', g); }
      box(-.31, .31, -.29, -.27, .86, .94, WL, 'podium_top_rail', 'wood', g); box(-.31, .31, -.29, -.27, .55, .6, WL, 'podium_mid_rail', 'wood', g); box(-.31, .31, -.29, -.27, .09, .17, WL, 'podium_bottom_rail', 'wood', g);
      const panel = (z0, z1, nm) => { box(-.27, .27, -.285, -.27, z0, z1, W, nm + '_field', 'wood', g); box(-.24, .24, -.296, -.285, z0 + .03, z1 - .03, WL, nm + '_raise', 'wood', g);   // raised field with a bevel frame
        for (const [ax, bx, az, bz] of [[-.27, .27, z0, z0 + .012], [-.27, .27, z1 - .012, z1], [-.27, -.258, z0, z1], [.258, .27, z0, z1]]) box(ax, bx, -.292, -.282, az, bz, dk, nm + '_bead', 'wood', g, false); };
      panel(.6, .86, 'podium_upper_panel'); panel(.17, .55, 'podium_lower_panel');
      // engraved brass name plate (a real plate standing proud of the panel, the letters cut in and filled black)
      box(-.21, .21, -.31, -.296, .655, .805, M.brass, 'podium_nameplate', 'metal', g);
      const eng = cnv(1024, 360, (c, w, h) => { c.clearRect(0, 0, w, h); c.strokeStyle = '#3a2a10'; c.lineWidth = 10; c.strokeRect(22, 22, w - 44, h - 44); c.lineWidth = 3; c.strokeRect(42, 42, w - 84, h - 84);
        c.font = 'bold 170px "DejaVu Serif", serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = 'rgba(255,240,190,.55)'; c.fillText('DR. FOX', w / 2 + 4, h / 2 + 8); c.fillStyle = '#2a1c08'; c.fillText('DR. FOX', w / 2, h / 2 + 4);
        for (const sx of [-1, 1]) { c.beginPath(); c.arc(w / 2 + sx * (w / 2 - 70), h / 2, 14, 0, 7); c.fillStyle = '#5a4418'; c.fill(); } }, false);
      decal(0, -.3115, .73, .4, .14, eng, 0, 'podium_nameplate_engraving', g);
      { const md = add(new THREE.CylinderGeometry(.085, .085, .014, 40), M.brass, 'podium_crest', 'metal', V(0, -.302, .36), g); md.rotation.x = Math.PI / 2;
        const cr = cnv(512, 512, (c, w, h) => { c.clearRect(0, 0, w, h); c.strokeStyle = '#3a2a10'; c.lineWidth = 12; c.beginPath(); c.arc(256, 256, 226, 0, 7); c.stroke(); c.lineWidth = 4; c.beginPath(); c.arc(256, 256, 196, 0, 7); c.stroke();
          c.fillStyle = '#3a2a10'; c.font = 'bold 54px "DejaVu Serif", serif'; c.textAlign = 'center'; c.fillText('1970', 256, 400); c.font = 'bold 150px "DejaVu Serif", serif'; c.fillText('M·E', 256, 300);
          for (let i = 0; i < 7; i++) { const an = Math.PI * (1.15 + i * .1); c.beginPath(); c.ellipse(256 + Math.cos(an) * 160, 256 + Math.sin(an) * 160, 22, 9, an + 1.57, 0, 7); c.fill(); c.beginPath(); c.ellipse(256 - Math.cos(an) * 160, 256 + Math.sin(an) * 160, 22, 9, -an - 1.57, 0, 7); c.fill(); } }, false);
        decal(0, -.3095, .36, .16, .16, cr, 0, 'podium_crest_relief', g); }
      box(-.4, .4, -.29, .28, .93, .96, dk, 'podium_cove', 'wood', g); box(-.43, .43, -.32, .31, .96, 1.0, W, 'podium_crown', 'wood', g);
      // the sloped reading desk: hinged at the back edge, the front raised 10 degrees; front fascia and side cheeks close the wedge
      const sl = grp(0, .31, 1.0, 0, 'podium_desk', g); sl.rotation.x = -.18;
      box(-.45, .45, -.67, 0, 0, .035, WL, 'podium_desk_top', 'wood', sl); box(-.46, .46, -.7, -.66, -.03, .045, W, 'podium_desk_nosing', 'wood', sl);
      box(-.42, .42, -.045, 0, .035, .075, W, 'podium_paper_ledge', 'wood', sl);
      for (const sx of [-1, 1]) box(sx * .43, sx * .455, -.67, 0, -.15, .045, W, 'podium_desk_cheek', 'wood', sl);
      const paper = toon('#f4efe0'); box(-.17, .13, -.5, -.1, .035, .047, paper, 'podium_notes_stack', 'plaster', sl);
      { const sh = box(-.14, .1, -.46, -.12, .047, .05, toon('#fbf7ea'), 'podium_note_sheet', 'plaster', sl); sh.rotation.y = .12;
        const lines = cnv(256, 340, (c, w, h) => { c.fillStyle = '#fbf7ea'; c.fillRect(0, 0, w, h); c.fillStyle = '#3a3448'; for (let i = 0; i < 14; i++) c.fillRect(24, 30 + i * 21, 80 + (i * 37 % 120), 4); c.fillStyle = '#b8282a'; c.fillRect(24, 26, 60, 6); }, false);
        const pg = add(new THREE.PlaneGeometry(.22, .32), toon('#ffffff', { map: lines }), 'podium_note_text', 'plaster', V(-.02, -.29, .0505), sl, false); pg.rotation.x = -Math.PI / 2; pg.rotation.z = .12; }
      box(-.47, .47, -.355, -.32, .98, 1.12, W, 'podium_front_fascia', 'wood', g); box(-.48, .48, -.365, -.33, 1.1, 1.13, WL, 'podium_fascia_lip', 'wood', g);
      // brass reading lamp with a green hood (back corner)
      { const lp = grp(.33, .2, 1.0, 0, 'podium_lamp', g); cyl(0, 0, 0, .025, .05, M.brass, 'lamp_base', 'metal', lp, .06); bar([0, 0, .025], [0, 0, .26], .008, M.brass, 'lamp_stem', 'metal', lp); bar([0, 0, .26], [-.12, -.12, .3], .007, M.brass, 'lamp_arm', 'metal', lp);
        const hd = add(new THREE.CylinderGeometry(.045, .045, .2, 20, 1, true, 0, Math.PI), toon('#2f6a3a', { side: THREE.DoubleSide }), 'lamp_hood', 'metal', V(-.14, -.14, .29), lp); hd.rotation.set(0, Math.PI / 4, Math.PI / 2);
        add(new THREE.CylinderGeometry(.012, .012, .16, 10), basic('#fff2c0', { toneMapped: false }), 'lamp_bulb_glow', 'lamp', V(-.14, -.14, .27), lp, false).rotation.set(0, Math.PI / 4, Math.PI / 2); }
      // gooseneck microphone at the front corner, head low (chin height of the stage, never across the face)
      { const mg = grp(-.36, -.3, 1.12, 0, 'podium_mic', g); cyl(0, 0, 0, .02, .032, M.black, 'mic_flange', 'metal', mg, .036);
        const pts = [[0, 0, .02], [0, .0, .12], [.01, .03, .2], [.03, .09, .25], [.05, .16, .26]].map(p => V(...p));
        add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, .008, 8), M.chrome, 'mic_gooseneck', 'metal', null, mg);
        { const cv = new THREE.CatmullRomCurve3(pts); for (let i = 1; i < 12; i++) add(new THREE.TorusGeometry(.0095, .002, 4, 12), M.steel, 'mic_neck_ring', 'metal', cv.getPoint(i / 12), mg, false).quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), cv.getTangent(i / 12)); }   // the ribbed gooseneck
        bar([.05, .16, .26], [.06, .2, .262], .011, M.black, 'mic_collar', 'metal', mg); bar([.06, .2, .262], [.07, .27, .265], .016, M.chrome, 'mic_body', 'metal', mg, .013);
        add(new THREE.SphereGeometry(.028, 16, 12), toon('#26262c'), 'mic_windscreen', 'cloth', V(.072, .29, .266), mg); }
      // (the mic cable runs inside the lectern, as in a real one: nothing loops outside the cabinet)
      // side shelf with a glass water jug and a tumbler
      { const sh = grp(.455, .0, 0, 0, 'podium_side_shelf', g); box(0, .2, -.13, .13, .84, .865, WL, 'shelf_board', 'wood', sh); for (const yy of [-.1, .1]) bar([.005, yy, .68], [.18, yy, .84], .008, M.brass, 'shelf_bracket', 'metal', sh);
        cyl(.1, -.04, .865, 1.06, .045, M.glass, 'water_jug', 'glass', sh, .055, 24); cyl(.1, -.04, .87, 1.0, .04, toon('#bfe0ee', { transparent: true, opacity: .45 }), 'jug_water', 'glass', sh, .05, 24);
        bar([.14, -.04, 1.03], [.165, -.04, .93], .006, M.glass, 'jug_handle', 'glass', sh); cyl(.1, .07, .865, .965, .027, M.glass, 'water_glass', 'glass', sh, .023, 20); }
      g.scale.y = .9;   // cartoon heads are big: the desk front at 1.0 m keeps the speaker's face clear of it from a low camera
      return g; },
    // rolling chalkboard on a steel A-frame: board centre height zc; returns { g, tex, mesh }
    rollingBoard(x, y, z, yaw, w, h, zc, draw, parent = scene) { const g = grp(x, y, z, yaw, 'chalkboard', parent), tex = boardTex(draw); box(-w / 2 - .06, w / 2 + .06, -.04, .04, zc - h / 2 - .06, zc + h / 2 + .06, M.walnut, 'board_frame', 'wood', g);
      const m = add(new THREE.PlaneGeometry(w, h), toon('#ffffff', { map: tex }), 'board_surface', 'plaster', V(0, -.045, zc), g, false);   // a plane faces three +Z = plan -Y = the front
      box(-w / 2, w / 2, -.12, .02, zc - h / 2 - .1, zc - h / 2 - .06, M.walnutL, 'board_tray', 'wood', g); for (const sx of [-1, 1]) { bar([sx * (w / 2 + .1), -.35, 0], [sx * (w / 2 + .1), 0, zc + h / 2], .02, M.steel, 'board_leg_front', 'metal', g); bar([sx * (w / 2 + .1), .35, 0], [sx * (w / 2 + .1), 0, zc + h / 2], .02, M.steel, 'board_leg_back', 'metal', g);
        for (const yy of [-.35, .35]) add(new THREE.SphereGeometry(.04, 10, 8), M.black, 'board_caster', 'metal', V(sx * (w / 2 + .1), yy, .04), g); }
      box(-.3, -.1, -.13, -.07, zc - h / 2 - .1, zc - h / 2 - .07, toon('#f6f3ea'), 'chalk_stick', 'plaster', g); box(.2, .45, -.14, -.06, zc - h / 2 - .1, zc - h / 2 - .05, toon('#7a5a3a'), 'board_eraser', 'wood', g); return { g, tex, mesh: m }; },
    // wall board (fixed to a wall at local y = 0, front -Y)
    wallBoard(x, y, z, yaw, w, h, draw, parent = scene) { const g = grp(x, y, z, yaw, 'wall_board', parent), tex = boardTex(draw); box(-w / 2 - .05, w / 2 + .05, -.03, 0, -h / 2 - .05, h / 2 + .05, M.walnutL, 'wallboard_frame', 'wood', g); const m = add(new THREE.PlaneGeometry(w, h), toon('#ffffff', { map: tex }), 'wallboard_surface', 'plaster', V(0, -.035, 0), g, false); box(-w / 2, w / 2, -.1, 0, -h / 2 - .06, -h / 2 - .03, M.walnutL, 'wallboard_tray', 'wood', g); return { g, tex, mesh: m }; },
    // round wall clock (face at local y = 0, front -Y); returns { g, set(minutes) }
    // 1970s electric wall clock (2026-12-17, CB: better clock design, no flicker with the walls): its BACK sits on the wall at local y = 0 and
    // everything is built forward of it with clear gaps (case .045 deep, dial recessed 1.5 cm behind the bezel, hands stacked 3 mm apart,
    // glass in front), so no face is ever coplanar with the wall or the rim. o.style 'school' (black case, chrome bezel) or 'brass'.
    clock(x, y, z, yaw, r = .22, parent = scene, o = {}) { const g = grp(x, y, z, yaw, 'clock', parent), st = o.style || 'school', ART = (K0.ART ||= makeArt(K0, THREE));
      const caseM = st === 'brass' ? M.brass : toon('#1e1c1e'), bezM = st === 'brass' ? M.brass : M.chrome;
      const cs = add(new THREE.CylinderGeometry(r + .02, r + .028, .045, 48, 1, true), caseM, 'clock_case', 'metal', V(0, -.0225, 0), g); cs.rotation.x = Math.PI / 2; cs.material = cs.material.clone(); cs.material.side = THREE.DoubleSide;   // open tube: the dial sits inside it
      add(new THREE.CircleGeometry(r + .02, 48), caseM, 'clock_back', 'metal', V(0, -.004, 0), g, false);
      add(new THREE.TorusGeometry(r + .012, .018, 12, 56), bezM, 'clock_rim', 'metal', V(0, -.05, 0), g);
      const dial = ART.clockFace({ maker: o.maker || 'ELECTRIC TIME', face: o.face }); const fm = add(new THREE.CircleGeometry(r, 56), toon('#ffffff', { map: dial }), 'clock_face', 'plaster', V(0, -.036, 0), g, false);
      const shapeHand = (L, wd, tail, col, name, d) => { const sh = new THREE.Shape(); sh.moveTo(-wd * .5, -tail); sh.lineTo(wd * .5, -tail); sh.lineTo(wd * .32, L * .82); sh.lineTo(0, L); sh.lineTo(-wd * .32, L * .82); sh.closePath();
        const p = new THREE.Group(); p.position.copy(V(0, -d, 0)); g.add(p); add(new THREE.ShapeGeometry(sh), toon(col, { side: THREE.DoubleSide }), name, 'metal', null, p, false); return p; };
      const hm = shapeHand(r * .56, .03, .03, '#1a1616', 'clock_hour', .039), mm = shapeHand(r * .84, .022, .035, '#1a1616', 'clock_minute', .042);
      const sm = new THREE.Group(); sm.position.copy(V(0, -.045, 0)); g.add(sm); add(new THREE.PlaneGeometry(.004, r * 1.1), toon('#b8282a', { side: THREE.DoubleSide }), 'clock_second', 'metal', new THREE.Vector3(0, r * .3, 0), sm, false);
      add(new THREE.CircleGeometry(.012, 16), toon('#b8282a'), 'clock_second_tail', 'metal', new THREE.Vector3(0, -r * .2, 0), sm, false);
      const cap = add(new THREE.CylinderGeometry(.009, .009, .012, 16), M.brass, 'clock_cap', 'metal', V(0, -.047, 0), g, false); cap.rotation.x = Math.PI / 2;
      const gl = add(new THREE.CircleGeometry(r + .004, 56), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .07, depthWrite: false }), 'clock_glass', 'glass', V(0, -.056, 0), g, false);
      const hl = add(new THREE.RingGeometry(r * .62, r * .8, 32, 1, 2.2, .9), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .16, depthWrite: false }), 'clock_glint', 'glass', V(0, -.057, 0), g, false);
      const set = (min, sec = 0) => { mm.rotation.z = -min / 60 * 6.283; hm.rotation.z = -min / 720 * 6.283; sm.rotation.z = -sec / 60 * 6.283; }; set(8 * 60 + 2); return { g, set }; },
    // DOOR CASING (2026-12-17, CB: "door design is not detailed at all"): a stepped architrave on one face of the wall around an opening
    // w x h (local x = 0 centre, floor z = 0). yA: the wall face's local y; fy: which way is out (-1 toward -Y, +1 toward +Y). Inner bead,
    // flat, back band, plinth blocks at the foot, a frieze with dentils and a cornice over the head.
    casing(g, w, h, yA, fy) { const W = M.walnut, WL = M.walnutL, dk = toon(PAL.walnutD), Y = d => yA + fy * d, hw = w / 2;
      for (const sx of [-1, 1]) { box(sx * hw, sx * (hw + .17), Y(0), Y(.022), .2, h + .14, W, 'door_casing', 'wood', g); box(sx * (hw + .15), sx * (hw + .2), Y(0), Y(.036), .2, h + .14, WL, 'door_casing_backband', 'wood', g);
        box(sx * hw, sx * (hw + .016), Y(0), Y(.03), .2, h + .02, dk, 'door_casing_bead', 'wood', g, false); box(sx * (hw - .01), sx * (hw + .21), Y(0), Y(.045), 0, .2, W, 'door_plinth_block', 'wood', g); }
      box(-hw - .2, hw + .2, Y(0), Y(.022), h, h + .14, W, 'door_casing_head', 'wood', g); box(-hw - .2, hw + .2, Y(0), Y(.036), h + .12, h + .17, WL, 'door_casing_head_band', 'wood', g);
      box(-hw - .2, hw + .2, Y(0), Y(.03), h + .17, h + .25, W, 'door_frieze', 'wood', g); const n = Math.round((w + .4) / .07); for (let i = 0; i < n; i++) { const xx = -hw - .2 + (i + .5) * (w + .4) / n; box(xx - .016, xx + .016, Y(.03), Y(.05), h + .2, h + .25, WL, 'door_dentil', 'wood', g, false); }
      box(-hw - .28, hw + .28, Y(0), Y(.075), h + .25, h + .3, W, 'door_cornice', 'wood', g); box(-hw - .3, hw + .3, Y(0), Y(.085), h + .3, h + .325, WL, 'door_cornice_cap', 'wood', g); },
    // one door LEAF built as real joinery (pieces around a glazed opening, so the window is a window): stiles, rails, a raised lower panel,
    // beads around the panel and the glass on both faces, a brass kick plate on both faces, wired safety glass, hinge knuckles on the hinge edge.
    // In the leaf's own frame: hinge edge at x = 0, the leaf runs toward x = dx * L; faces at y = -t/2 and +t/2. Returns the group.
    leaf(par, L, h, dx, mat, o = {}) { const t = .05, W = M.walnut, dk = toon(PAL.walnutD), X = u => dx * u, gw = o.glass !== false, gz0 = 1.32, gz1 = 1.98, e = .13;
      const B = (u0, u1, z0, z1, m, nm, y0 = -t / 2, y1 = t / 2, sh = true) => box(X(u0), X(u1), y0, y1, z0, z1, m, nm, 'wood', par, sh);
      if (gw) { B(0, L, 0, gz0, mat, 'door_leaf'); B(0, L, gz1, h, mat, 'door_leaf'); B(0, e, gz0, gz1, mat, 'door_leaf_stile'); B(L - e, L, gz0, gz1, mat, 'door_leaf_stile');
        const wire = cnv(256, 256, (c, w2, h2) => { c.fillStyle = '#9ec4d8'; c.fillRect(0, 0, w2, h2); c.strokeStyle = 'rgba(40,50,60,.55)'; c.lineWidth = 2; for (let i = 0; i <= w2; i += 32) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, h2); c.stroke(); c.beginPath(); c.moveTo(0, i); c.lineTo(w2, i); c.stroke(); } c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.moveTo(20, 230); c.lineTo(90, 230); c.lineTo(200, 20); c.lineTo(150, 20); c.fill(); });
        wire.repeat.set(1, 1); const gm = new THREE.MeshPhysicalMaterial({ color: '#ffffff', map: wire, roughness: .1, transparent: true, opacity: .42, side: THREE.DoubleSide, depthWrite: false });
        const gp = add(new THREE.PlaneGeometry(L - 2 * e, gz1 - gz0), gm, 'door_wired_glass', 'glass', V(X(L / 2), 0, (gz0 + gz1) / 2), par, false); }
      else B(0, L, 0, h, mat, 'door_leaf');
      for (const fy of [-1, 1]) { const y0 = fy * t / 2, y1 = fy * (t / 2 + .012), yb = fy * (t / 2 + .02);
        const ring = (u0, u1, z0, z1, nm) => { const r = .022; B(u0, u1, z0, z0 + r, dk, nm, y0, yb, false); B(u0, u1, z1 - r, z1, dk, nm, y0, yb, false); B(u0, u0 + r, z0, z1, dk, nm, y0, yb, false); B(u1 - r, u1, z0, z1, dk, nm, y0, yb, false); };
        B(e + .03, L - e - .03, .38, 1.0, mat, 'door_raised_panel', y0, y1); ring(e, L - e, .33, 1.05, 'door_panel_bead'); if (gw) ring(e - .022, L - e + .022, gz0 - .022, gz1 + .022, 'door_glass_bead');
        else ring(e, L - e, 1.25, h - .2, 'door_panel_bead'), B(e + .03, L - e - .03, 1.3, h - .25, mat, 'door_raised_panel', y0, y1);
        B(.03, L - .03, .03, .26, M.brass, 'door_kick_plate', y0, fy * (t / 2 + .004)); }
      for (const z of [.25, 1.15, h - .25]) { cyl(X(-.008), 0, z - .06, z + .06, .013, M.brass, 'door_hinge_knuckle', 'metal', par); cyl(X(-.008), 0, z + .06, z + .072, .007, M.brass, 'door_hinge_pin', 'metal', par); }
      return par; },
    // double doors in a wall (2026-12-17 rebuild): the hall face of the wall at local y = 0, the wall .13 deep toward +Y (the corridor);
    // leaves swing toward -Y by open (0..1). Lining in the opening, architraves on BOTH faces, glazed panel leaves, brass push plates on the
    // hall side, chrome pull handles and an overhead closer on the corridor side, the astragal over the meeting edge. Returns { g, open(k) }.
    doubleDoor(x, y, z, yaw, w = 1.8, h = 2.3, col = PAL.walnutL, parent = scene, o = {}) { const g = grp(x, y, z, yaw, 'double_doors', parent); const mat = TM(TEX.wood(col), '#ffffff', .8), dep = o.depth ?? .13;
      box(-w / 2 - .02, -w / 2, 0, dep, 0, h + .12, M.walnut, 'door_jamb_l', 'wood', g); box(w / 2, w / 2 + .02, 0, dep, 0, h + .12, M.walnut, 'door_jamb_r', 'wood', g); box(-w / 2 - .02, w / 2 + .02, 0, dep, h, h + .12, M.walnut, 'door_head', 'wood', g);
      box(-w / 2, w / 2, .02, dep - .02, h - .03, h, toon(PAL.walnutD), 'door_stop', 'wood', g, false);
      F.casing(g, w + .04, h + .12 - .14, 0, -1); F.casing(g, w + .04, h + .12 - .14, dep, 1);
      const leaves = [-1, 1].map(sx => { const piv = new THREE.Group(); piv.position.copy(V(sx * w / 2, 0, 0)); g.add(piv); const L = w / 2 - .01;
        F.leaf(piv, L, h, -sx, mat);
        const pp = box(-sx * (L - .32), -sx * (L - .06), -.026, -.031, 1.02, 1.38, M.brass, 'door_push_plate', 'metal', piv);
        bar([-sx * (L - .14), .07, .92], [-sx * (L - .14), .07, 1.36], .014, M.chrome, 'door_pull_handle', 'metal', piv); for (const zz of [.95, 1.33]) bar([-sx * (L - .14), .025, zz], [-sx * (L - .14), .07, zz], .009, M.chrome, 'door_pull_post', 'metal', piv);
        box(-sx * .12, -sx * .42, .025, .07, h - .16, h - .07, toon('#3a3a40'), 'door_closer', 'metal', piv); bar([-sx * .4, .06, h - .1], [-sx * .5, .1, h + .02], .008, toon('#3a3a40'), 'door_closer_arm', 'metal', piv);
        if (sx > 0) box(-L - .035, -L + .025, -.04, .04, 0, h, M.walnut, 'door_astragal', 'wood', piv);   // the strip over the meeting edges: no corridor light through the 2 cm gap (it read as a white line)
        return { piv, sx }; });
      const open = k => { for (const { piv, sx } of leaves) piv.rotation.y = sx * k * 1.45; }; open(0); return { g, open }; },
    // single door set on a wall face (local y = 0, room toward -Y): casing, a glazed or six-panel leaf a hair off the wall, a lever handle with a
    // rose and key escutcheon, or (o.exit) a chrome panic bar; returns the group
    door(x, y, z, yaw, w = .92, h = 2.15, col = PAL.walnutL, parent = scene, o = {}) { const g = grp(x, y, z, yaw, 'door', parent), mat = TM(TEX.wood(col), '#ffffff', .8);
      box(-w / 2 - .02, w / 2 + .02, -.012, 0, 0, h + .02, toon('#1a1418'), 'door_shadow_gap', 'wood', g, false); F.casing(g, w + .04, h + .02, 0, -1);
      const piv = new THREE.Group(); piv.position.copy(V(w / 2, -.04, 0)); g.add(piv); F.leaf(piv, w, h, -1, mat, { glass: !!o.glass });
      if (o.exit) { bar([-w + .08, -.075, 1.0], [-.1, -.075, 1.0], .022, M.chrome, 'door_panic_bar', 'metal', piv); for (const xx of [-w + .1, -.12]) box(xx - .03, xx + .03, -.075, -.025, .96, 1.04, toon('#3a3a40'), 'door_panic_mount', 'metal', piv); }
      else { const hx = -w + .09; cyl(hx, -.03, .99, 1.01, .03, M.brass, 'door_rose', 'metal', piv).rotation.x = Math.PI / 2; bar([hx, -.035, 1.0], [hx, -.075, 1.0], .009, M.brass, 'door_lever_neck', 'metal', piv); bar([hx, -.075, 1.0], [hx + .12, -.08, .99], .011, M.brass, 'door_lever', 'metal', piv);
        box(hx - .012, hx + .012, -.03, -.026, .88, .92, M.brass, 'door_keyhole_plate', 'metal', piv); }
      return g; },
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
    frame(x, y, z, yaw, w, h, tex, parent = scene) { const g = grp(x, y, z, yaw, 'picture_frame', parent); box(-w / 2 - .03, w / 2 + .03, -.02, 0, -h / 2 - .03, h / 2 + .03, M.walnut, 'frame_border', 'wood', g, false); const m = add(new THREE.PlaneGeometry(w, h), toon('#ffffff', { map: tex }), 'frame_picture', 'plaster', V(0, -.026, 0), g, false); return g; },   // 6 mm off the frame face: never coplanar (flicker)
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
  const K0 = {};
  return Object.assign(K0, { scene, V, rnd, rr, jit, cnv, TEX, TM, M, F, add, box, bar, cyl, grp, plane, decal, sign, chalk, boardTex, chalkLayer, room, aimSun, hideSky, point, spot, states, basic, toon, REL, MET, PAL });
}

// the nonsense on the hall board, in stages (0 = clean, 1 = the lecture's board, 2 = after the questions: more loops, "SEE?")
export function drawNonsense(g, w, h, C, stage = 1) {
  // The board of the 1970 Dr. Fox lecture ("Mathematical Game Theory as Applied to Physician Education"): a real-looking lecture board
  // (title, payoff matrix, decision tree, formulas) whose contents are confident nonsense. Everything inside a 56 px margin of the slate.
  // stage 1: the lecture board; 1 < stage <= 2: the answer is written live (FLUMMOXIMATION letter by letter, then its underline, then SEE? circled)
  if (stage <= 0) return;
  let sd = 4242; const R = () => { sd = (sd * 16807) % 2147483647; return (sd - 1) / 2147483646; }, J = (a) => (R() * 2 - 1) * a;   // own seed: the same wobble every redraw
  const ink = '#f4f1e6', inkY = '#f3df8a', inkP = '#f2b8c6';
  const line = (pts, wd = 8, col = ink) => { g.strokeStyle = col; g.lineCap = g.lineJoin = 'round'; g.lineWidth = wd; g.globalAlpha = .93; g.beginPath(); pts.forEach(([x, y], i) => { const jx = x + J(1.4), jy = y + J(1.4); i ? g.lineTo(jx, jy) : g.moveTo(jx, jy); }); g.stroke(); g.globalAlpha = 1; };
  const seg = (x0, y0, x1, y1, wd = 8, col = ink) => { const n = Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0) / 40)), pts = []; for (let i = 0; i <= n; i++) pts.push([x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n]); line(pts, wd, col); };
  const head = (x, y, ang, sz = 24, wd = 8, col = ink) => line([[x + Math.cos(ang + 2.6) * sz, y + Math.sin(ang + 2.6) * sz], [x, y], [x + Math.cos(ang - 2.6) * sz, y + Math.sin(ang - 2.6) * sz]], wd, col);
  const ring = (cx, cy, rx, ry, wd = 7, col = ink, a0 = -1.9, sweep = 6.55) => { const pts = []; for (let i = 0; i <= 48; i++) { const a = a0 + sweep * i / 48, k = 1 + J(.025); pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]); } line(pts, wd, col); };
  const txt = (t, x, y, px, rot = 0, col = ink, upto = 1) => {   // hand-set: each letter on its own small tilt and baseline
    g.save(); g.translate(x, y); g.rotate(rot); g.font = `bold ${px}px "DejaVu Sans", "Liberation Sans", Arial, sans-serif`; g.textBaseline = 'middle'; g.fillStyle = col; let cx = 0; const n = Math.round(t.length * upto);
    for (let i = 0; i < t.length; i++) { const ch = t[i], cw = g.measureText(ch).width, r = J(.06), dy = J(px * .045); if (i < n) { g.save(); g.translate(cx, dy); g.rotate(r); g.globalAlpha = .94; g.fillText(ch, 0, 0); g.restore(); } cx += cw * (.96 + J(.03)); }
    g.restore(); g.globalAlpha = 1; return cx; };
  const M = 56;
  // title, underlined twice
  const tw = txt('MATHEMATICAL GAME THEORY', M + 8, 74, 60, -.012);
  seg(M + 4, 118, M + 12 + tw, 112, 7); seg(M + 30, 130, M + tw - 20, 126, 5);
  txt('as applied to  Physician Education', M + 40, 170, 40, -.01, inkY);
  // payoff matrix (left)
  const X0 = M + 70, Y0 = 250, CW = 170, RH = 92;
  txt('Dr.', X0 + CW * .42, Y0 - 34, 36); txt('Pt.', X0 + CW * 1.42, Y0 - 34, 36);
  for (let i = 0; i <= 2; i++) seg(X0 - 8, Y0 + i * RH, X0 + CW * 2 + 6, Y0 + i * RH + J(4), 6); for (let i = 0; i <= 2; i++) seg(X0 + i * CW, Y0 - 10, X0 + i * CW + J(4), Y0 + RH * 2 + 8, 6);
  txt('ego', M + 2, Y0 + RH * .5, 34, 0, inkY); txt('ergo', M - 4, Y0 + RH * 1.5, 32, 0, inkY);
  txt('(0, ∞)', X0 + 22, Y0 + RH * .5, 40); txt('(?, 1)', X0 + CW + 24, Y0 + RH * .5, 40); txt('(ψ, ψ)', X0 + 18, Y0 + RH * 1.5, 40); txt('(∅, 7)', X0 + CW + 22, Y0 + RH * 1.5, 40);
  ring(X0 + CW * 1.5, Y0 + RH * 1.5, 92, 40, 6, inkP);   // the "equilibrium", circled in pink
  // formulas (middle)
  txt('∫ meaning · dx  =  0', 520, 300, 50, -.02); txt('E[ sense ]  →  ∅', 540, 392, 50, .015); txt('( jargon )²  ≥  truth', 520, 484, 50, -.01);
  line([[880, 520], [930, 560], [1010, 572]], 7); head(1010, 572, .15);
  // decision tree (right): circled nodes, labelled branches
  const N = [[1250, 270, 'D'], [1090, 430, 'YES'], [1250, 450, 'NO'], [1405, 430, '?'], [1040, 590, '∅'], [1150, 600, 'Ψ']];
  for (const [a, b, lab] of [[0, 1, 'p=½'], [0, 2, 'p=π'], [0, 3, 'p=−1'], [1, 4, ''], [1, 5, '']]) { const [x0, y0] = N[a], [x1, y1] = N[b], d = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / d, uy = (y1 - y0) / d; seg(x0 + ux * 40, y0 + uy * 40, x1 - ux * 44, y1 - uy * 44, 6); if (lab) txt(lab, (x0 + x1) / 2 + (ux < -.2 ? -96 : ux > .2 ? 14 : 10), (y0 + y1) / 2 - 6, 30, 0, inkY); }
  for (const [x, y, lab] of N) { const r = lab.length > 1 ? 52 : 38; ring(x, y, r, 38, 6); g.save(); g.font = 'bold 34px "DejaVu Sans", sans-serif'; const lw = g.measureText(lab).width; g.restore(); txt(lab, x - lw / 2, y + 2, 34); }
  // conclusion (bottom left), boxed
  txt('∴  Q.E.D. ?', M + 20, 650, 56, -.02); line([[M + 2, 604], [M + 340, 598], [M + 344, 700], [M - 2, 704], [M + 2, 600]], 6);
  // the answer, written live
  if (stage > 1) { const p = Math.min(1, stage - 1), pw = Math.min(1, p / .7);
    const ww = txt('FLUMMOXIMATION', 470, 668, 64, -.025, inkY, pw);
    if (p > .7) { const u = Math.min(1, (p - .7) / .12); seg(466, 712, 466 + ww * u, 704, 7, inkY); if (u >= 1) seg(490, 726, 466 + ww - 20, 720, 5, inkY); }
    if (p > .85) { const u = Math.min(1, (p - .85) / .15); txt('SEE?', 1250, 700, 70, -.08, ink, u); if (u >= 1) ring(1325, 698, 118, 64, 7, inkP, -2.4, 6.3); } }
}

// REAL FOOTAGE ON THE TVs (CB 2026-12-17 'use real frames from the video, not some design image'): feeds/<name>/NN.jpg are frames of this
// film itself (the hall lecture 1066-1118, the kitchen show 1638-1676), rendered with render.mjs --no-captions and cropped 4:3.
// Rebuild them after a set or cast change in those shots (see feeds/README.md). loadFeed waits for every frame before the set is built.
export async function loadFeed(name, n) {
  const one = i => new Promise(ok => { const im = new Image(); im.onload = () => ok(im); im.onerror = () => ok(null); im.src = new URL(`../feeds/${name}/${String(i).padStart(2, '0')}.jpg`, import.meta.url).href; });
  const ims = (await Promise.all([...Array(n).keys()].map(one))).filter(Boolean); if (ims.length < n) console.warn(`kit70 loadFeed: ${name} has ${ims.length} of ${n} frames`); return ims;
}
// what a TV shows (drawn on its canvas each frame): kind 'lecture' (the actor on the hall stage, arms moving), 'roast' (the cooking show), 'off'
export function drawTV(g, w, h, kind, t, o = {}) {
  const scan = () => { g.globalAlpha = .12; g.fillStyle = '#000'; for (let y = 0; y < h; y += 4) g.fillRect(0, y, w, 1.5); g.globalAlpha = 1; const gr = g.createRadialGradient(w / 2, h / 2, h * .2, w / 2, h / 2, h * .8); gr.addColorStop(0, 'rgba(255,255,255,.08)'); gr.addColorStop(1, 'rgba(0,0,0,.55)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); };
  if (kind === 'off') { g.fillStyle = '#20262a'; g.fillRect(0, 0, w, h); scan(); return; }
  if (o.feed && o.feed.length) {   // real film frames at 15 fps (every 2nd frame of the source), a CRT look over them: slight bloom, scan lines, rounded vignette
    const im = o.feed[Math.floor(t * 15) % o.feed.length], k = Math.max(w / im.width, h / im.height), iw = im.width * k, ih = im.height * k;
    g.fillStyle = '#000'; g.fillRect(0, 0, w, h); g.filter = 'saturate(1.15) contrast(1.05)'; g.drawImage(im, (w - iw) / 2, (h - ih) / 2, iw, ih); g.filter = 'none';
    g.globalAlpha = .1; g.globalCompositeOperation = 'lighter'; g.filter = 'blur(3px)'; g.drawImage(im, (w - iw) / 2, (h - ih) / 2, iw, ih); g.filter = 'none'; g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
    scan(); return; }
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
