// art70.js: the pictures on the walls and the clocks (2026-12-17, CB: "make sure those pictures in the walls create some good pictures and
// clocks design not just slamming a image placeholder, make sure the clocks doesn't flicker with the walls").
//   painting(kind, seed, w, h)  a canvas texture of a real-looking 1970s hotel / office / home picture, painted in layers and then worked over
//                               with brush strokes that pick up the colour under them (impasto), canvas weave and a warm varnish falloff.
//                               kinds: landscape (mountain lake at dusk), seascape (sailboat, cliffs), still (vase of flowers, fruit, drape),
//                               portrait (an anonymous 19th-century worthy, dark ground), abstract (70s colour fields and arcs), botanical (fern plate)
//   clockFace(o)                the printed dial of a 1970s electric wall clock (minute track, bold numerals, small print, red sweep hand drawn apart)
// Seeded: the same seed paints the same picture every time (no flicker between redraws).
export function makeArt(K, THREE) {
  const KINDS = ['landscape', 'still', 'seascape', 'abstract', 'barn', 'autumn'];   // portrait and botanical stay callable by name, never picked by seed (they read badly small)
  const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.userData = { canvas: c, g }; return t; };
  const rng = seed => { let s = (seed * 9301 + 49297) % 233280 || 1; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
  const lerpC = (a, b, t) => { const A = new THREE.Color(a), B = new THREE.Color(b); return '#' + A.lerp(B, t).getHexString(); };
  const grad = (g, x0, y0, x1, y1, stops) => { const q = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(([t, c]) => q.addColorStop(t, c)); return q; };
  const blob = (g, pts, col, a = 1) => { g.globalAlpha = a; g.fillStyle = col; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); g.globalAlpha = 1; };
  const ridge = (r, w, y0, amp, n, rough) => { const pts = [[0, y0]]; let y = y0; for (let i = 1; i <= n; i++) { const x = i / n * w; y = y0 - amp * Math.abs(Math.sin(i / n * Math.PI * (1.2 + r() * 1.5) + r())) - (r() - .5) * rough; pts.push([x, y]); } return pts; };

  function finish(g, w, h, r, strokes = 1) {   // impasto: short strokes in the colour already there, along a wandering direction; weave; varnish
    const d = g.getImageData(0, 0, w, h).data, N = Math.round(w * h / 140 * strokes);
    for (let i = 0; i < N; i++) { const x = r() * w, y = r() * h, k = ((y | 0) * w + (x | 0)) * 4, L = 10 + r() * 22, an = Math.sin(x * .013) * .8 + Math.cos(y * .017) * .6 + (r() - .5) * .6;
      const j = (r() - .5) * 14; g.strokeStyle = `rgb(${Math.min(255, d[k] + j)},${Math.min(255, d[k + 1] + j)},${Math.min(255, d[k + 2] + j)})`; g.globalAlpha = .45; g.lineWidth = 3 + r() * 5; g.lineCap = 'round';
      g.beginPath(); g.moveTo(x - Math.cos(an) * L / 2, y - Math.sin(an) * L / 2); g.lineTo(x + Math.cos(an) * L / 2, y + Math.sin(an) * L / 2); g.stroke(); }
    // (no 1 px canvas weave: a 3 px line grid aliased into jagged pixels and shimmer once the picture is small on screen) a soft canvas tooth
    // instead, and the whole picture pre-filtered with a slight blur, so it shrinks cleanly through the mipmaps
    for (let i = 0; i < 220; i++) { g.globalAlpha = .035; g.fillStyle = r() < .5 ? '#000' : '#fff'; g.beginPath(); g.ellipse(r() * w, r() * h, 20 + r() * 60, 10 + r() * 30, r() * 3, 0, 7); g.fill(); }
    g.globalAlpha = 1; { const c2 = document.createElement('canvas'); c2.width = w; c2.height = h; const g2 = c2.getContext('2d'); g2.filter = 'blur(1.1px)'; g2.drawImage(g.canvas, 0, 0); g.clearRect(0, 0, w, h); g.drawImage(c2, 0, 0); }
    g.globalAlpha = 1; const v = g.createRadialGradient(w / 2, h / 2, Math.min(w, h) * .25, w / 2, h / 2, Math.max(w, h) * .75); v.addColorStop(0, 'rgba(255,230,180,0)'); v.addColorStop(1, 'rgba(70,40,10,.32)'); g.fillStyle = v; g.fillRect(0, 0, w, h); }

  const P = {
    landscape(g, w, h, r) {
      const day = r() < .5; g.fillStyle = grad(g, 0, 0, 0, h * .62, day ? [[0, '#4a7ab8'], [.6, '#a8c8e0'], [1, '#f0e8d0']] : [[0, '#3c4f78'], [.45, '#c4708a'], [.75, '#f0a860'], [1, '#f7d690']]); g.fillRect(0, 0, w, h);
      g.globalAlpha = .9; g.fillStyle = '#fff1c4'; g.beginPath(); g.arc(w * (.55 + r() * .2), h * .5, h * .07, 0, 7); g.fill(); g.globalAlpha = 1;
      for (let i = 0; i < 5; i++) { g.globalAlpha = .35; g.fillStyle = '#f6c8a0'; g.beginPath(); g.ellipse(r() * w, h * (.12 + r() * .25), w * (.12 + r() * .15), h * .025, 0, 0, 7); g.fill(); } g.globalAlpha = 1;
      const far = ridge(r, w, h * .56, h * .22, 9, 14); blob(g, [...far, [w, h], [0, h]], '#6d6a92');
      blob(g, ridge(r, w, h * .52, h * .06, 6, 8).map(([x, y]) => [x, y + h * .02]).concat([[w, h * .56], [0, h * .56]]), '#e9e3ef', .0);
      const mid = ridge(r, w, h * .62, h * .16, 7, 10); blob(g, [...mid, [w, h], [0, h]], '#46587a');
      g.fillStyle = grad(g, 0, h * .62, 0, h * .8, [[0, '#f2b878'], [.5, '#a07a8c'], [1, '#2e3e5c']]); g.fillRect(0, h * .63, w, h * .2);   // the lake, the sky in it
      g.globalAlpha = .5; g.fillStyle = '#fff1c4'; for (let i = 0; i < 14; i++) g.fillRect(w * .55 + (r() - .5) * w * .2, h * (.64 + i * .012), w * (.03 + r() * .08), 2); g.globalAlpha = 1;
      blob(g, [[0, h * .78], [w * .3, h * .74], [w * .6, h * .8], [w, h * .76], [w, h], [0, h]], '#2a3a24');
      for (let i = 0; i < 16; i++) { const x = r() * w * (i < 8 ? .35 : 1) + (i < 8 ? 0 : 0), b = h * (.78 + r() * .08), th = h * (.12 + r() * .14); g.fillStyle = lerpC('#1a2a1c', '#2f4a2a', r()); g.beginPath(); g.moveTo(x, b - th); for (let k = 0; k <= 5; k++) { const yy = b - th + th * k / 5, ww = th * .22 * k / 5; g.lineTo(x + ww, yy + th * .08); g.lineTo(x + ww * .45, yy + th * .08); } g.lineTo(x - th * .1, b); for (let k = 5; k >= 0; k--) { const yy = b - th + th * k / 5, ww = th * .22 * k / 5; g.lineTo(x - ww * .45, yy + th * .08); g.lineTo(x - ww, yy + th * .08); } g.fill(); }
    },
    seascape(g, w, h, r) {
      g.fillStyle = grad(g, 0, 0, 0, h * .55, [[0, '#7ea6c8'], [1, '#e8e0c8']]); g.fillRect(0, 0, w, h);
      for (let i = 0; i < 6; i++) { g.globalAlpha = .7; g.fillStyle = '#fbf6ea'; const cx = r() * w, cy = h * (.12 + r() * .2); for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(cx + (k - 2) * h * .045, cy + Math.abs(k - 2) * h * .012, h * (.04 + r() * .03), 0, 7); g.fill(); } } g.globalAlpha = 1;
      blob(g, [[w * .62, h * .56], [w * .72, h * .3], [w * .82, h * .26], [w, h * .22], [w, h * .6]], '#8a6a4a'); blob(g, [[w * .7, h * .58], [w * .78, h * .36], [w, h * .3], [w, h * .62]], '#6a4e36');
      g.fillStyle = grad(g, 0, h * .55, 0, h, [[0, '#3a6a8a'], [1, '#1a3a52']]); g.fillRect(0, h * .55, w, h * .45);
      g.strokeStyle = '#d8e8ee'; g.globalAlpha = .6; g.lineWidth = 2; for (let i = 0; i < 40; i++) { const y = h * (.58 + r() * .4), x = r() * w, L = 10 + r() * 30; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + L / 2, y - 4, x + L, y); g.stroke(); } g.globalAlpha = 1;
      const bx = w * (.25 + r() * .15), by = h * .7; blob(g, [[bx - w * .1, by], [bx + w * .1, by], [bx + w * .07, by + h * .05], [bx - w * .08, by + h * .05]], '#7a2a22');
      blob(g, [[bx, by - h * .34], [bx + w * .09, by - h * .02], [bx, by - h * .02]], '#f4efe2'); blob(g, [[bx - .01 * w, by - h * .3], [bx - w * .08, by - h * .03], [bx - .01 * w, by - h * .03]], '#e6dcc6');
      g.strokeStyle = '#3a2a1a'; g.lineWidth = 3; g.beginPath(); g.moveTo(bx, by - h * .36); g.lineTo(bx, by); g.stroke();
    },
    still(g, w, h, r) {
      g.fillStyle = grad(g, 0, 0, w, h, [[0, '#3a2a1e'], [1, '#1a120c']]); g.fillRect(0, 0, w, h);
      g.fillStyle = grad(g, 0, h * .7, 0, h, [[0, '#7a4a2a'], [1, '#4a2a16']]); g.fillRect(0, h * .72, w, h * .28);   // table
      blob(g, [[w * .5, h * .72], [w * .95, h * .7], [w, h * .95], [w * .62, h], [w * .45, h * .86]], '#c8b8a0', .9);   // drape
      const vx = w * .38, vy = h * .72; g.fillStyle = grad(g, vx - w * .09, 0, vx + w * .09, 0, [[0, '#1f4a5a'], [.4, '#4a8aa0'], [1, '#13323e']]); g.beginPath(); g.moveTo(vx - w * .05, vy); g.bezierCurveTo(vx - w * .13, vy - h * .12, vx - w * .1, vy - h * .25, vx - w * .035, vy - h * .3); g.lineTo(vx + w * .035, vy - h * .3); g.bezierCurveTo(vx + w * .1, vy - h * .25, vx + w * .13, vy - h * .12, vx + w * .05, vy); g.fill();
      g.globalAlpha = .55; g.fillStyle = '#e8f4f6'; g.fillRect(vx - w * .06, vy - h * .22, 4, h * .14); g.globalAlpha = 1;
      for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (r() - .5) * 2.2, L = h * (.2 + r() * .16), fx = vx + Math.cos(a) * L * .9, fy = vy - h * .3 + Math.sin(a) * L; g.strokeStyle = '#3e5a2a'; g.lineWidth = 3; g.beginPath(); g.moveTo(vx, vy - h * .28); g.quadraticCurveTo(vx + (fx - vx) * .3, fy + L * .3, fx, fy); g.stroke();
        const pc = ['#e8a43a', '#d8502a', '#f2e2c8', '#c83a5a', '#f2c84a'][i % 5]; for (let k = 0; k < 7; k++) { g.fillStyle = lerpC(pc, '#ffffff', r() * .3); g.beginPath(); g.ellipse(fx + Math.cos(k) * h * .025, fy + Math.sin(k) * h * .025, h * .024, h * .014, k, 0, 7); g.fill(); } g.fillStyle = '#4a2a10'; g.beginPath(); g.arc(fx, fy, h * .012, 0, 7); g.fill(); }
      for (const [fx, fy, c, rr] of [[.62, .74, '#c8302a', .05], [.7, .76, '#e8b030', .045], [.66, .7, '#7a9a2a', .04], [.2, .77, '#d86a2a', .04]]) { g.fillStyle = grad(g, w * fx - h * rr, h * fy - h * rr, w * fx + h * rr, h * fy + h * rr, [[0, lerpC(c, '#ffffff', .35)], [1, lerpC(c, '#000000', .45)]]); g.beginPath(); g.arc(w * fx, h * fy, h * rr, 0, 7); g.fill(); }
    },
    portrait(g, w, h, r) {
      g.fillStyle = grad(g, 0, 0, w, h, [[0, '#4a3a24'], [1, '#1a140c']]); g.fillRect(0, 0, w, h);
      const v = g.createRadialGradient(w * .45, h * .35, 10, w * .45, h * .35, h * .7); v.addColorStop(0, 'rgba(140,110,60,.55)'); v.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = v; g.fillRect(0, 0, w, h);
      const cx = w * .5, cy = h * .4; blob(g, [[cx - w * .36, h], [cx - w * .3, h * .7], [cx - w * .1, h * .6], [cx + w * .1, h * .6], [cx + w * .3, h * .7], [cx + w * .36, h]], '#1e1a1a');   // coat
      blob(g, [[cx - w * .07, h * .6], [cx, h * .78], [cx + w * .07, h * .6]], '#f0ead8'); blob(g, [[cx - w * .03, h * .62], [cx, h * .7], [cx + w * .03, h * .62]], '#2a2020');   // shirt, cravat
      g.fillStyle = grad(g, cx - h * .14, 0, cx + h * .14, 0, [[0, '#a87a5a'], [.45, '#e8c4a0'], [1, '#8a5e40']]); g.beginPath(); g.ellipse(cx, cy, h * .12, h * .16, 0, 0, 7); g.fill();
      g.fillStyle = '#d8d4cc'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(cx + s * h * .11, cy + h * .04, h * .045, h * .1, s * .2, 0, 7); g.fill(); }   // white side-whiskers
      g.fillStyle = '#cfc8bc'; g.beginPath(); g.ellipse(cx, cy - h * .13, h * .11, h * .05, 0, Math.PI, 0); g.fill();
      g.fillStyle = '#2a1a12'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(cx + s * h * .045, cy - h * .01, h * .014, h * .008, 0, 0, 7); g.fill(); } g.strokeStyle = '#6a3e2a'; g.lineWidth = 2; g.beginPath(); g.moveTo(cx - h * .03, cy + h * .08); g.quadraticCurveTo(cx, cy + h * .09, cx + h * .03, cy + h * .08); g.stroke();
      g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + h * .012, cy + h * .045); g.lineTo(cx - h * .006, cy + h * .05); g.stroke();
    },
    abstract(g, w, h, r) {
      const pal = [['#e8a43a', '#c8502a', '#2f6a6c', '#f2e8d0', '#5a3a2a'], ['#f2c84a', '#d86a2a', '#7a3a5a', '#efe6d0', '#2a3a4a'], ['#9ab84a', '#2f6a6c', '#e8b030', '#f4efe2', '#4a2a1a']][Math.floor(r() * 3)];
      g.fillStyle = pal[3]; g.fillRect(0, 0, w, h);
      const n = 4 + Math.floor(r() * 3); for (let i = 0; i < n; i++) { g.strokeStyle = pal[i % 3]; g.lineWidth = h * (.05 + r() * .04); g.beginPath(); g.arc(w * (r() < .5 ? 0 : 1), h, h * (.3 + i * .14), Math.PI, 2 * Math.PI); g.stroke(); }
      g.fillStyle = pal[4]; g.globalAlpha = .85; g.beginPath(); g.arc(w * (.3 + r() * .4), h * (.25 + r() * .15), h * .1, 0, 7); g.fill(); g.globalAlpha = 1;
      g.fillStyle = pal[1]; g.fillRect(w * .06, h * .06, w * .2, h * .06);
    },
    botanical(g, w, h, r) {
      g.fillStyle = '#efe4c6'; g.fillRect(0, 0, w, h); g.strokeStyle = '#7a6a4a'; g.lineWidth = 2; g.strokeRect(w * .05, h * .05, w * .9, h * .9);
      const cx = w * .5, base = h * .82; g.strokeStyle = '#3e5a2a'; g.lineWidth = 3; g.beginPath(); g.moveTo(cx, base); g.quadraticCurveTo(cx + w * .08, h * .5, cx - w * .02, h * .14); g.stroke();
      for (let i = 1; i < 18; i++) { const t = i / 18, x = cx + w * .08 * Math.sin(t * 3) * (1 - t) - w * .02 * t, y = base - (base - h * .14) * t, L = w * .3 * Math.sin(t * Math.PI) + w * .03;
        for (const s of [-1, 1]) { g.fillStyle = lerpC('#4f7a3a', '#86a85a', r()); g.beginPath(); g.ellipse(x + s * L / 2, y - L * .12, L / 2, h * .012 + L * .05, s * -.3, 0, 7); g.fill(); } }
      g.fillStyle = '#4a3a2a'; g.font = `italic ${Math.round(h * .045)}px "DejaVu Serif", serif`; g.textAlign = 'center'; g.fillText('Polypodium vulgare', cx, h * .9); g.font = `${Math.round(h * .03)}px "DejaVu Serif", serif`; g.fillText('PLATE ' + (3 + Math.floor(r() * 40)), cx, h * .1);
    },
  };
  // two motel classics added 2026-12-17 (CB: the botanical plate read as a blob): the red barn in the fields, the birch path in autumn
  P.barn = (g, w, h, r) => {
    g.fillStyle = grad(g, 0, 0, 0, h * .55, [[0, '#5a8ac0'], [1, '#e8e4d0']]); g.fillRect(0, 0, w, h);
    for (let i = 0; i < 4; i++) { g.globalAlpha = .75; g.fillStyle = '#fbf6ea'; const cx = r() * w, cy = h * (.1 + r() * .18); for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(cx + (k - 1.5) * h * .05, cy + Math.abs(k - 1.5) * h * .01, h * (.035 + r() * .025), 0, 7); g.fill(); } } g.globalAlpha = 1;
    blob(g, [...ridge(r, w, h * .5, h * .06, 6, 4), [w, h], [0, h]], '#7a9a8a'); blob(g, [...ridge(r, w, h * .56, h * .05, 5, 4), [w, h], [0, h]], '#8aa25a');
    g.fillStyle = grad(g, 0, h * .6, 0, h, [[0, '#c8b45a'], [1, '#8a7a2a']]); g.fillRect(0, h * .6, w, h * .4);
    g.strokeStyle = '#a8963e'; g.lineWidth = 3; for (let i = -8; i <= 8; i++) { g.beginPath(); g.moveTo(w * .62 + i * 8, h * .6); g.lineTo(w * .62 + i * 70, h); g.stroke(); }
    const bx = w * (.5 + r() * .12), by = h * .62, bw = w * .2, bh = h * .16; g.fillStyle = '#a8322a'; g.fillRect(bx, by - bh, bw, bh);
    blob(g, [[bx - w * .01, by - bh], [bx + bw * .18, by - bh - h * .07], [bx + bw * .82, by - bh - h * .07], [bx + bw + w * .01, by - bh]], '#4a3a34');
    g.strokeStyle = '#f2ece0'; g.lineWidth = 3; const dx = bx + bw * .35, dw = bw * .3, dh = bh * .62; g.strokeRect(dx, by - dh, dw, dh); g.beginPath(); g.moveTo(dx, by - dh); g.lineTo(dx + dw, by); g.moveTo(dx + dw, by - dh); g.lineTo(dx, by); g.stroke(); g.fillStyle = '#2a2020'; g.fillRect(bx + bw * .42, by - bh * .86, bw * .16, bh * .14);
    g.fillStyle = grad(g, bx + bw + w * .01, 0, bx + bw + w * .06, 0, [[0, '#9aa0a2'], [.5, '#d8dcdc'], [1, '#7a8082']]); g.fillRect(bx + bw + w * .01, by - bh * 1.5, w * .05, bh * 1.5); g.beginPath(); g.arc(bx + bw + w * .035, by - bh * 1.5, w * .025, Math.PI, 0); g.fill();
    const tx = w * (.12 + r() * .1); g.fillStyle = '#4a3020'; g.fillRect(tx - 6, h * .45, 12, h * .25); for (let i = 0; i < 26; i++) { g.fillStyle = lerpC('#2e5a24', '#6a9a3a', r()); g.beginPath(); g.arc(tx + (r() - .5) * w * .2, h * (.3 + r() * .2), h * (.04 + r() * .05), 0, 7); g.fill(); }
    g.strokeStyle = '#5a4430'; g.lineWidth = 4; for (let x = -20; x < w + 40; x += 46) { g.beginPath(); g.moveTo(x, h * .8); g.lineTo(x + 4, h * .92); g.stroke(); } for (const yy of [.83, .88]) { g.beginPath(); g.moveTo(0, h * yy); g.lineTo(w, h * (yy - .02)); g.stroke(); }
  };
  P.autumn = (g, w, h, r) => {
    g.fillStyle = grad(g, 0, 0, 0, h, [[0, '#e8d8b0'], [1, '#c8a870']]); g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) { g.globalAlpha = .85; g.fillStyle = ['#c8502a', '#e8a43a', '#d86a2a', '#a8322a', '#e8c84a', '#8a5a2a'][i % 6]; g.beginPath(); g.arc(r() * w, h * (r() * .55), h * (.04 + r() * .07), 0, 7); g.fill(); } g.globalAlpha = 1;
    blob(g, [[w * .44, h * .62], [w * .56, h * .62], [w * .9, h], [w * .1, h]], '#b89a68');   // the path
    blob(g, [[0, h * .62], [w * .44, h * .62], [w * .1, h], [0, h]], '#7a6a2a'); blob(g, [[w * .56, h * .62], [w, h * .62], [w, h], [w * .9, h]], '#7a6a2a');
    for (let i = 0; i < 7; i++) { const x = i < 4 ? w * (.04 + i * .1) : w * (.62 + (i - 4) * .12), tw = w * (.018 + r() * .012), top = -10; g.fillStyle = '#efeae0'; g.fillRect(x, top, tw, h * (.7 + r() * .15)); g.fillStyle = '#2a2420'; for (let k = 0; k < 9; k++) g.fillRect(x + (r() < .5 ? 0 : tw * .4), h * r() * .8, tw * .6, 3); }
    for (let i = 0; i < 120; i++) { g.fillStyle = ['#c8502a', '#e8a43a', '#d86a2a', '#e8c84a'][i % 4]; g.globalAlpha = .9; g.beginPath(); g.ellipse(r() * w, h * (.66 + r() * .34), 5, 3, r() * 3, 0, 7); g.fill(); } g.globalAlpha = 1;
  };
  function painting(kind, seed = 1, w = 1024, h = 768) {
    const r = rng(seed); kind = KINDS.includes(kind) ? kind : KINDS[Math.abs(seed) % KINDS.length];
    return tex(w, h, (g, W, H) => { P[kind](g, W, H, r); finish(g, W, H, r, kind === 'botanical' ? .25 : kind === 'abstract' ? .6 : 1); });
  }
  // the dial of a 1970s electric wall clock: cream face, minute track, bold numerals, the maker's small print, a hairline ring
  function clockFace(o = {}) {
    return tex(1024, 1024, (g, w, h) => { const c = w / 2, R = w / 2 - 6; g.fillStyle = o.face || '#f6f1e2'; g.beginPath(); g.arc(c, c, R, 0, 7); g.fill();
      const v = g.createRadialGradient(c, c * .8, R * .2, c, c, R); v.addColorStop(0, 'rgba(255,255,255,.25)'); v.addColorStop(1, 'rgba(120,100,70,.18)'); g.fillStyle = v; g.fill();
      g.strokeStyle = o.ink || '#1e1a1a'; g.lineWidth = 4; g.beginPath(); g.arc(c, c, R * .93, 0, 7); g.stroke(); g.lineWidth = 2; g.beginPath(); g.arc(c, c, R * .86, 0, 7); g.stroke();
      g.fillStyle = o.ink || '#1e1a1a'; for (let i = 0; i < 60; i++) { const a = i / 60 * 2 * Math.PI, big = i % 5 === 0; g.save(); g.translate(c + Math.sin(a) * R * .895, c - Math.cos(a) * R * .895); g.rotate(a); g.fillRect(big ? -6 : -2.5, big ? -26 : -14, big ? 12 : 5, big ? 52 : 28); g.restore(); }
      g.font = `bold ${Math.round(R * .2)}px "DejaVu Sans", "Liberation Sans", Arial, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
      for (let i = 1; i <= 12; i++) { const a = i / 12 * 2 * Math.PI; g.fillText(String(i), c + Math.sin(a) * R * .68, c - Math.cos(a) * R * .68 + 4); }
      g.font = `bold ${Math.round(R * .055)}px "DejaVu Sans", sans-serif`; g.fillText(o.maker || 'ELECTRIC TIME', c, c - R * .3); g.font = `${Math.round(R * .04)}px "DejaVu Sans", sans-serif`; g.fillText(o.sub || '110 V  ·  60 ~', c, c + R * .32);
      if (o.red !== false) { g.fillStyle = '#b8282a'; g.beginPath(); g.arc(c, c + R * .45, R * .03, 0, 7); g.fill(); } });
  }
  return { painting, clockFace, KINDS };
}
