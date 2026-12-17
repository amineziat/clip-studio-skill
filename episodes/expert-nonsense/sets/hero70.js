// hero70.js: the story's hero objects, built first and alone at model detail (DENSITY_RULES step 0): real geometry, not a box with a
// picture on it. Each builder works in a group whose FRONT faces local -Y (plan), like kit70.js. Inside the group the geometry is made in
// three.js axes: X = plan x, Y = up (plan z), Z = -plan y (so the front, plan -Y, is three +Z).
//   namePlate(K, THREE, x, y, z, yaw)  the DR. FOX desk plate: chamfered walnut block with a routed slot and grain, a bevelled brass plate
//                                      leaning back 18 deg, the letters ENGRAVED into the brass (a displaced grid, black enamel in the cuts,
//                                      a double border line), two slotted brass screws, brass end caps, a green felt pad. ~70k triangles.
//   fanfoldResume(K, THREE, x, y, z, o) the resume on 1970 continuous computer paper (green bars, sprocket holes in tear-off margins,
//                                      perforated folds every 11 in): a thick stack on the desk, a sheet that runs over the desk's front
//                                      edge, hangs and piles in a zigzag on the floor. set(k) unrolls it (k 0..1). The page is rebuilt as
//                                      one ribbon mesh that bends round the desk edge (r 12 mm), with the fanfold creases in it.
const FONT = (w, px) => `${w} ${px}px "DejaVu Sans", "Liberation Sans", Arial, sans-serif`;
const SERIF = (w, px) => `${w} ${px}px "DejaVu Serif", "Liberation Serif", Georgia, serif`;

export function makeHeroes(K, THREE) {
  const { cnv } = K, mk = (geo, mat, name, parent, role = 'metal', shadow = true) => { const m = new THREE.Mesh(geo, mat); m.name = name; m.userData.role = role; m.castShadow = shadow; m.receiveShadow = true; parent.add(m); return m; };
  let s = 91; const rnd = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };

  // ---------------------------------------------------------------- the name plate
  function namePlate(x, y, z, yaw = 0, parent) {
    const g = K.grp(x, y, z, yaw, 'name_plate', parent);
    const W = .30, D = .075, H = .024;
    // walnut block: a profile (chamfered front and back top edges) extruded along X, with a grain texture
    const grain = cnv(512, 128, (c, w, h) => { c.fillStyle = '#5a3620'; c.fillRect(0, 0, w, h); for (let i = 0; i < 70; i++) { c.strokeStyle = `rgba(${rnd() < .5 ? '30,14,6' : '140,92,56'},${.15 + rnd() * .3})`; c.lineWidth = .6 + rnd() * 1.6; c.beginPath(); let yy = rnd() * h; c.moveTo(0, yy); for (let xx = 0; xx <= w; xx += 16) { yy += (rnd() - .5) * 3; c.lineTo(xx, yy); } c.stroke(); }
      for (let i = 0; i < 6; i++) { c.strokeStyle = 'rgba(40,20,8,.35)'; c.lineWidth = 1; const cx = rnd() * w, cy = rnd() * h; for (let r = 3; r < 16; r += 3) { c.beginPath(); c.ellipse(cx, cy, r * 2.4, r * .6, 0, 0, 7); c.stroke(); } } }, true);
    grain.repeat.set(1, 1);
    const walnut = new THREE.MeshStandardMaterial({ map: grain, roughness: .42, metalness: 0, color: '#ffffff' });
    const prof = new THREE.Shape(); const c1 = .006, c2 = .004;
    prof.moveTo(-D / 2, 0); prof.lineTo(D / 2, 0); prof.lineTo(D / 2, H - c2); prof.lineTo(D / 2 - c2, H); prof.lineTo(-D / 2 + c1, H); prof.lineTo(-D / 2, H - c1); prof.closePath();
    const blockGeo = new THREE.ExtrudeGeometry(prof, { depth: W, bevelEnabled: true, bevelThickness: .0015, bevelSize: .0015, bevelSegments: 3, curveSegments: 4 });
    blockGeo.translate(0, 0, -W / 2); blockGeo.rotateY(Math.PI / 2);   // profile (z-plan depth, up) -> extruded along X
    // after rotateY(+90): shape x (depth) -> -Z three... we want +Z = front: the profile's -D/2 side (bigger chamfer) is the front
    const block = mk(blockGeo, walnut, 'plate_block', g, 'wood');
    { const uv = blockGeo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 3, uv.getY(i) * 3); }
    // the routed slot on top (dark), the felt pad under it
    mk(new THREE.BoxGeometry(W - .02, .002, .006), new THREE.MeshStandardMaterial({ color: '#1d0f07', roughness: .9 }), 'plate_slot', g, 'wood', false).position.set(0, H + .0002, .004);
    mk(new THREE.BoxGeometry(W - .006, .0015, D - .006), new THREE.MeshStandardMaterial({ color: '#2f5a3a', roughness: 1 }), 'plate_felt', g, 'cloth', false).position.set(0, -.0007, 0);
    // brass plate: a bevelled slab, leaning back, sitting in the slot
    const PW = .27, PH = .062, PT = .0035, tilt = -.31;
    const brassCol = new THREE.Color('#d8a84a');
    const brass = new THREE.MeshPhysicalMaterial({ color: '#ffffff', vertexColors: true, metalness: .92, roughness: .28, clearcoat: .5, clearcoatRoughness: .2 });
    const plate = new THREE.Group(); plate.name = 'plate_brass_g'; plate.position.set(0, H - .001, .004); plate.rotation.x = tilt; g.add(plate);
    const ps = new THREE.Shape(); const r = .004; ps.moveTo(-PW / 2 + r, 0); ps.lineTo(PW / 2 - r, 0); ps.quadraticCurveTo(PW / 2, 0, PW / 2, r); ps.lineTo(PW / 2, PH - r); ps.quadraticCurveTo(PW / 2, PH, PW / 2 - r, PH); ps.lineTo(-PW / 2 + r, PH); ps.quadraticCurveTo(-PW / 2, PH, -PW / 2, PH - r); ps.lineTo(-PW / 2, r); ps.quadraticCurveTo(-PW / 2, 0, -PW / 2 + r, 0);
    const slab = new THREE.ExtrudeGeometry(ps, { depth: PT, bevelEnabled: true, bevelThickness: .0008, bevelSize: .0008, bevelSegments: 2, curveSegments: 6 }); slab.translate(0, 0, -PT - .0025);   // the slab's bevelled front sits 1.7 mm behind the engraved face, so the cuts show
    { const n = slab.attributes.position.count, col = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const k = .82 + .08 * Math.sin(slab.attributes.position.getX(i) * 900); col[i * 3] = brassCol.r * k; col[i * 3 + 1] = brassCol.g * k; col[i * 3 + 2] = brassCol.b * k; } slab.setAttribute('color', new THREE.BufferAttribute(col, 3)); }
    mk(slab, brass, 'plate_brass', plate);
    // the engraved face: a fine grid over the front, pushed in where the letters and the border are, black enamel in the cuts,
    // a brushed stripe pattern in the colour (horizontal brushing)
    const NX = 540, NY = 124, FW = PW - .006, FH = PH - .006;
    const mask = (() => { const c = document.createElement('canvas'); c.width = NX + 1; c.height = NY + 1; const q = c.getContext('2d'); q.fillStyle = '#000'; q.fillRect(0, 0, c.width, c.height);
      q.strokeStyle = '#fff'; q.lineWidth = 2.2; q.strokeRect(7, 7, c.width - 14, c.height - 14); q.lineWidth = 1; q.strokeRect(12, 12, c.width - 24, c.height - 24);
      q.fillStyle = '#fff'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.font = SERIF('bold', 64); q.fillText('DR. FOX', c.width / 2, c.height * .44);
      q.font = FONT('bold', 15); q.fillText('M.D.   ·   PROFESSOR OF MATHEMATICAL BEHAVIOR', c.width / 2, c.height * .80);
      return q.getImageData(0, 0, c.width, c.height).data; })();
    const face = new THREE.PlaneGeometry(FW, FH, NX, NY); face.translate(0, PH / 2, 0);
    { const p = face.attributes.position, n = p.count, col = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) { const ix = i % (NX + 1), iy = Math.floor(i / (NX + 1)), m = mask[(iy * (NX + 1) + ix) * 4] / 255;
        p.setZ(i, p.getZ(i) - m * .0011);
        const br = .86 + .1 * Math.sin(iy * 2.1 + Math.sin(ix * .05) * 2) * .5 + .06 * Math.sin(iy * 7.3);
        const k = m > .45 ? .09 : br; col[i * 3] = brassCol.r * k; col[i * 3 + 1] = brassCol.g * k; col[i * 3 + 2] = brassCol.b * k * (m > .45 ? 1.1 : 1); }
      face.setAttribute('color', new THREE.BufferAttribute(col, 3)); face.computeVertexNormals(); }
    mk(face, brass, 'plate_engraved_face', plate, 'metal', false);
    // two slotted screws at the ends, brass end caps on the block
    const screwM = new THREE.MeshPhysicalMaterial({ color: '#c99a40', metalness: 1, roughness: .3 });
    for (const sx of [-1, 1]) { const sg = new THREE.Group(); sg.position.set(sx * (PW / 2 - .009), PH / 2, .0006); plate.add(sg);
      const head = mk(new THREE.SphereGeometry(.0034, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), screwM, 'plate_screw', sg); head.rotation.x = Math.PI / 2; head.scale.set(1, 1, .45);
      const slot = mk(new THREE.BoxGeometry(.0058, .0007, .0012), new THREE.MeshStandardMaterial({ color: '#2a1a0a' }), 'plate_screw_slot', sg, 'metal', false); slot.position.z = .0014; slot.rotation.z = sx * .6;
      const cap = mk(new THREE.BoxGeometry(.004, H + .002, D + .002), screwM, 'plate_endcap', g); cap.position.set(sx * (W / 2 + .0035), H / 2, 0); }
    K.TALLY && K.TALLY.add && K.TALLY.add('name_plate');
    return g;
  }

  // ---------------------------------------------------------------- the fanfold resume
  // paper texture: 9.5 in wide continuous form, green bars (1/2 in), tear-off margins with sprocket holes, perforation line every 11 in,
  // typed text in each green and white band (the resume: name block, then ENDLESS lists of degrees, papers, awards, committees)
  const PAGE = .2794, WID = .2413, PAGES = 7;
  function paperTex() {
    const PX = 4096 / (PAGE * PAGES), w = Math.round(WID * PX), h = 4096;
    const lines = ['EDUCATION', 'M.D. (HONORS), 1948', 'PH.D. MATHEMATICAL BEHAVIOR', 'POST-DOC: GAME THEORY OF MEANING', 'PUBLICATIONS (SELECTED, 211)', '"ON THE ZEBRA OF THE EGO" 1961', '"SIGMA MEANING, A PRIMER" 1963', '"CIRCLES AND WHY" 1965', '"FLUMMOXIMATION" (3 VOLS) 1968',
      'AWARDS', 'MEDAL OF APPLIED NONSENSE 1964', 'GOLDEN ERGO 1966, 1967, 1969', 'COMMITTEES', 'CHAIR, SOCIETY OF EXPERT EXPERTS', 'VISITING EXPERT, EVERYWHERE', 'LECTURES GIVEN: ALL OF THEM', 'REFERENCES: YES', 'HOBBIES: GAMES, MATH, GAME MATH'];
    return cnv(w, h, (c, W, H) => {
      c.fillStyle = '#f7f4ea'; c.fillRect(0, 0, W, H);
      const m = Math.round(.0127 * PX), band = Math.round(.0127 * PX);
      for (let y = 0, k = 0; y < H; y += band, k++) if (k % 2 === 0) { c.fillStyle = 'rgba(126,176,130,.42)'; c.fillRect(m, y, W - 2 * m, band); }
      c.fillStyle = '#e9e4d6'; c.fillRect(0, 0, m, H); c.fillRect(W - m, 0, m, H);
      c.strokeStyle = 'rgba(80,70,50,.5)'; c.setLineDash([3, 3]); c.lineWidth = 1; for (const xx of [m, W - m]) { c.beginPath(); c.moveTo(xx, 0); c.lineTo(xx, H); c.stroke(); }
      for (let p = 1; p < PAGES; p++) { const yy = Math.round(p * PAGE * PX); c.beginPath(); c.moveTo(0, yy); c.lineTo(W, yy); c.stroke(); }
      c.setLineDash([]); c.fillStyle = '#3a3428'; const hole = .0127 * PX; for (let y = hole / 2; y < H; y += hole) for (const xx of [m / 2, W - m / 2]) { c.beginPath(); c.arc(xx, y, hole * .2, 0, 7); c.fill(); }
      c.fillStyle = '#26221e'; c.textAlign = 'left'; const fs = Math.max(7, Math.round(band * .55));
      c.font = FONT('bold', fs * 2.2); c.textAlign = 'center'; c.fillText('CURRICULUM VITAE', W / 2, band * 2.3); c.font = FONT('bold', fs * 1.6); c.fillText('DR. MYRON L. FOX', W / 2, band * 4.2); c.textAlign = 'left';
      let li = 0; c.font = `${fs}px "DejaVu Sans Mono", "Liberation Mono", monospace`;
      for (let y = band * 6; y < H - band; y += band * .5 + 1) { const t = lines[li % lines.length]; const head = /^[A-Z ]+$/.test(t) && !t.includes('"') && t.length < 14;
        c.globalAlpha = .82 + rnd() * .18; c.font = (head ? 'bold ' : '') + `${fs}px "DejaVu Sans Mono", "Liberation Mono", monospace`; c.fillText((head ? '' : '  - ') + t + (head ? '' : ' ' + (1940 + (li * 7) % 30)), m + 8 + (head ? 0 : 6), y + fs * .8); li++; }
      c.globalAlpha = 1;
      for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(120,100,60,${.03 + rnd() * .05})`; c.beginPath(); c.ellipse(rnd() * W, rnd() * H, 4 + rnd() * 20, 2 + rnd() * 8, rnd() * 3, 0, 7); c.fill(); }
    }, false);
  }

  function fanfoldResume(x, y, z, o = {}, parent) {
    const g = K.grp(x, y, z, o.yaw || 0, 'resume_fanfold', parent);
    const edge = o.edge ?? .2, drop = o.drop ?? z, tex = paperTex();
    tex.anisotropy = 8;
    const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: .85, side: THREE.DoubleSide });
    // the unread stack: PAGES-ish folded sheets, each with a slight skew, the top sheet is where the ribbon starts
    const stackH = .018, stack = new THREE.Group(); stack.name = 'resume_stack'; g.add(stack);
    const side = new THREE.MeshStandardMaterial({ color: '#efe9da', roughness: .9 });
    for (let i = 0; i < 12; i++) { const sh = mk(new THREE.BoxGeometry(WID, stackH / 12 * .9, PAGE), [side, side, mat, side, side, side], 'resume_stack_sheet', stack, 'plaster'); sh.position.set((rnd() - .5) * .003, i * stackH / 12, .02 + (rnd() - .5) * .003); sh.rotation.y = (rnd() - .5) * .02; }
    // the ribbon: arc length s from the top of the stack forward to the desk edge, round the edge, down, then the floor zigzag
    const NW = 10, NS = 260;
    const geo = new THREE.BufferGeometry(), pos = new Float32Array((NW + 1) * (NS + 1) * 3), uv = new Float32Array((NW + 1) * (NS + 1) * 2), idx = [];
    for (let j = 0; j < NS; j++) for (let i = 0; i < NW; i++) { const a = j * (NW + 1) + i, b = a + 1, c = a + NW + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
    geo.setIndex(idx); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    const rib = mk(geo, mat, 'resume_ribbon', g, 'plaster'); rib.frustumCulled = false;
    const z0 = stackH, R = .012, top = (edge + .02), hangL = drop - R - .004;
    // centre line in (front f, up u) where f = distance toward the front (three +Z), u = height
    const at = (sArc, L) => { let s = sArc;
      if (s <= top) return [s - .02 + .0, z0 + .001 - s / top * (z0 - .002), 0];   // runs off the stack down to the desk top, toward the edge
      s -= top; const q = Math.PI / 2 * R; if (s <= q) { const a = s / R; return [edge + Math.sin(a) * R, .001 - R + Math.cos(a) * R, a]; }
      s -= q; if (s <= hangL) { const fold = (sArc / PAGE) % 1, zig = .006 * Math.sin(fold * Math.PI * 2) * Math.min(1, s / .1); return [edge + R + zig, .001 - R - s, Math.PI / 2]; }
      s -= hangL; // on the floor: zigzag pile, panels of PAGE folding back and forth, each layer 2 mm higher
      const p = Math.floor(s / (PAGE * .5)), r2 = s - p * PAGE * .5, dir = p % 2 ? -1 : 1, f0 = edge + R + .02 + (p % 2 ? PAGE * .5 : 0);
      return [f0 + dir * r2, -drop + .002 + p * .0022 + Math.sin(r2 / (PAGE * .5) * Math.PI) * .012, 0]; };
    const set = k => { const L = top + Math.PI / 2 * R + hangL * Math.min(1, k / .7) + (k > .7 ? (k - .7) / .3 * PAGE * 2.2 : 0), sMax = Math.max(L, top);
      for (let j = 0; j <= NS; j++) { const sA = j / NS * sMax, [f, u] = at(sA, sMax), cup = .0025;
        for (let i = 0; i <= NW; i++) { const t = i / NW, xx = (t - .5) * WID, k3 = (j * (NW + 1) + i);
          pos[k3 * 3] = xx; pos[k3 * 3 + 1] = u + cup * (1 - Math.pow(2 * t - 1, 2)) * (f > edge + R / 2 && u < 0 ? 0 : 1); pos[k3 * 3 + 2] = f + (f > edge + R / 2 && u < 0 ? cup * (1 - Math.pow(2 * t - 1, 2)) : 0);
          uv[k3 * 2] = t; uv[k3 * 2 + 1] = 1 - sA / (PAGE * PAGES); } }
      geo.attributes.position.needsUpdate = true; geo.attributes.uv.needsUpdate = true; geo.computeVertexNormals(); geo.computeBoundingSphere(); rib.visible = true; };
    set(o.k ?? 0);
    // a big chrome paper clip on the stack corner, and a coffee ring on the top sheet
    const clip = new THREE.CatmullRomCurve3([[0, 0, 0], [0, 0, .03], [.006, 0, .036], [.012, 0, .03], [.012, 0, .004], [.018, 0, -.002], [.024, 0, .004], [.024, 0, .024]].map(p => new THREE.Vector3(...p)));
    const cm = mk(new THREE.TubeGeometry(clip, 60, .0008, 6, false), new THREE.MeshPhysicalMaterial({ color: '#d8dde2', metalness: 1, roughness: .2 }), 'resume_clip', g); cm.position.set(-WID / 2 + .01, stackH + .0012, -.11); cm.rotation.y = .1;
    K.TALLY && K.TALLY.add && K.TALLY.add('resume_fanfold');
    return { group: g, set };
  }

  // ---------------------------------------------------------------- the 1970 steel "tanker" desk (Dr. Fox's office)
  // rounded pedestal bodies, a laminate top with a chrome edge band and a lino inset, drawers with recessed chrome channel pulls and
  // label-card holders, a key lock, a pencil drawer, a recessed black kick base with glides, a pressed-rib modesty panel at the back,
  // scuffs and a worn patch where his elbows go. Front (drawers) = local -Y.
  const rr = (w, d, h, r, b = .002) => { const sh = new THREE.Shape(), x = w / 2 - r, y = d / 2 - r; sh.moveTo(-x, -d / 2); sh.lineTo(x, -d / 2); sh.absarc(x, -y, r, -Math.PI / 2, 0); sh.lineTo(w / 2, y); sh.absarc(x, y, r, 0, Math.PI / 2); sh.lineTo(-x, d / 2); sh.absarc(-x, y, r, Math.PI / 2, Math.PI); sh.lineTo(-w / 2, -y); sh.absarc(-x, -y, r, Math.PI, Math.PI * 1.5);
    const geo = new THREE.ExtrudeGeometry(sh, { depth: Math.max(1e-3, h - 2 * b), bevelEnabled: b > 0, bevelThickness: b, bevelSize: b, bevelSegments: 2, curveSegments: 6 }); geo.rotateX(-Math.PI / 2); geo.translate(0, b, 0); return geo; };   // plan footprint (w along X, d along plan y), h up from 0
  const at = (m, x, y, z) => { m.position.set(x, z, -y); return m; };   // place by plan coordinates inside a group
  const steelTex = col => cnv(256, 256, (c, w, h) => { c.fillStyle = col; c.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(${rnd() < .5 ? '255,255,255' : '0,0,0'},${.02 + rnd() * .04})`; c.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 3, 1); }
    for (let i = 0; i < 14; i++) { c.strokeStyle = `rgba(40,40,40,${.06 + rnd() * .1})`; c.lineWidth = .7; c.beginPath(); const x0 = rnd() * w, y0 = rnd() * h; c.moveTo(x0, y0); c.lineTo(x0 + (rnd() - .5) * 60, y0 + (rnd() - .5) * 12); c.stroke(); } }, true);
  function tankerDesk(x, y, yaw = 0, W = 1.6, D = .8, parent) {
    const g = K.grp(x, y, 0, yaw, 'desk', parent), TOP = .76;
    const body = new THREE.MeshStandardMaterial({ map: steelTex('#7d8a80'), roughness: .55, metalness: .25 }), bodyD = new THREE.MeshStandardMaterial({ map: steelTex('#6c786f'), roughness: .6, metalness: .25 });
    const chrome = new THREE.MeshPhysicalMaterial({ color: '#e4e8ec', metalness: 1, roughness: .16 }), black = new THREE.MeshStandardMaterial({ color: '#1e1d22', roughness: .7 });
    const lam = cnv(512, 256, (c, w, h) => { c.fillStyle = '#5d6b62'; c.fillRect(0, 0, w, h); for (let i = 0; i < 2400; i++) { c.fillStyle = `rgba(${rnd() < .5 ? '230,240,232' : '30,40,34'},${.05 + rnd() * .08})`; c.fillRect(rnd() * w, rnd() * h, 1, 1); }
      c.fillStyle = 'rgba(255,255,255,.07)'; c.beginPath(); c.ellipse(w * .5, h * .78, w * .22, h * .14, 0, 0, 7); c.fill();   // the worn patch where his elbows go
      for (let i = 0; i < 5; i++) { c.strokeStyle = 'rgba(80,60,40,.18)'; c.lineWidth = 3; c.beginPath(); c.arc(rnd() * w, rnd() * h, 14 + rnd() * 6, 0, 5.5); c.stroke(); } }, false);   // coffee rings
    // the top: steel shell, laminate inset, chrome edge band all round
    at(K.add(rr(W, D, .035, .02, .004), body, 'desk_top_shell', 'metal', null, g), 0, 0, TOP - .035);
    const ins = K.add(new THREE.PlaneGeometry(W - .05, D - .05), new THREE.MeshStandardMaterial({ map: lam, roughness: .5 }), 'desk_top_lino', 'plaster', null, g, false); ins.rotation.x = -Math.PI / 2; at(ins, 0, 0, TOP + .0015);
    { const band = new THREE.Shape(); const w2 = W / 2 + .002, d2 = D / 2 + .002, r = .022; band.moveTo(-w2 + r, -d2); band.lineTo(w2 - r, -d2); band.absarc(w2 - r, -d2 + r, r, -Math.PI / 2, 0); band.lineTo(w2, d2 - r); band.absarc(w2 - r, d2 - r, r, 0, Math.PI / 2); band.lineTo(-w2 + r, d2); band.absarc(-w2 + r, d2 - r, r, Math.PI / 2, Math.PI); band.lineTo(-w2, -d2 + r); band.absarc(-w2 + r, -d2 + r, r, Math.PI, Math.PI * 1.5);
      const hole = new THREE.Path(); const w3 = W / 2 - .006, d3 = D / 2 - .006; hole.moveTo(-w3, -d3); hole.lineTo(-w3, d3); hole.lineTo(w3, d3); hole.lineTo(w3, -d3); hole.closePath(); band.holes.push(hole);
      const bg = new THREE.ExtrudeGeometry(band, { depth: .012, bevelEnabled: false, curveSegments: 6 }); bg.rotateX(-Math.PI / 2); at(K.add(bg, chrome, 'desk_edge_band', 'metal', null, g, false), 0, 0, TOP - .012); }
    // pedestals: left 3 drawers, right a box drawer + a file drawer; a centre pencil drawer
    const ped = (cx, kind) => { const pw = .42, pd = D - .06;
      at(K.add(rr(pw, pd, TOP - .035 - .07, .018, .003), body, 'desk_pedestal', 'metal', null, g), cx, .01, .07);
      at(K.add(new THREE.BoxGeometry(pw - .05, .07, pd - .06), black, 'desk_kick', 'plastic', null, g), cx, .03, .0);
      for (const sx of [-1, 1]) for (const sy of [-1, 1]) at(K.add(new THREE.CylinderGeometry(.016, .018, .012, 12), black, 'desk_glide', 'plastic', null, g, false), cx + sx * (pw / 2 - .04), sy * (pd / 2 - .05), .006);
      const rows = kind === 3 ? [[.085, .2], [.295, .2], [.505, .17]] : [[.085, .32], [.42, .25]];
      rows.forEach(([z0, h], i) => { const fz = z0 + h / 2, dr = new THREE.Group(); dr.name = 'desk_drawer'; g.add(dr); at(dr, cx, -pd / 2 + .005, fz);
        const front = K.add(rr(pw - .03, .02, h - .012, .008, .003), bodyD, 'desk_drawer_front', 'metal', null, dr); front.position.set(0, -(h - .012) / 2, 0);
        const pull = K.add(new THREE.BoxGeometry(pw * .55, .014, .018), chrome, 'desk_drawer_pull', 'metal', null, dr); pull.position.set(0, h * .3, .016);
        const lip = K.add(new THREE.BoxGeometry(pw * .55, .005, .02), black, 'desk_pull_shadow', 'metal', null, dr, false); lip.position.set(0, h * .3 - .008, .012);
        const card = K.add(new THREE.BoxGeometry(.07, .03, .004), chrome, 'desk_label_holder', 'metal', null, dr, false); card.position.set(0, h * .3 - .035, .012);
        const lab2 = K.add(new THREE.PlaneGeometry(.06, .022), new THREE.MeshStandardMaterial({ color: ['#f2ead8', '#f6e7b8', '#e8f0e0'][i % 3] }), 'desk_label_card', 'plaster', null, dr, false); lab2.position.set(0, h * .3 - .035, .0145);
        if (i === 0 && kind === 3) { const lock = K.add(new THREE.CylinderGeometry(.009, .009, .01, 14), chrome, 'desk_lock', 'metal', null, dr); lock.rotation.x = Math.PI / 2; lock.position.set(pw * .36, h * .3, .014); } }); };
    ped(-W / 2 + .23, 3); ped(W / 2 - .23, 2);
    { const dr = new THREE.Group(); dr.name = 'desk_pencil_drawer'; g.add(dr); at(dr, 0, -D / 2 + .03, TOP - .075); const f = K.add(rr(W - .9, .02, .07, .008, .003), bodyD, 'desk_pencil_front', 'metal', null, dr); f.position.y = -.035; const pl = K.add(new THREE.BoxGeometry(.22, .012, .016), chrome, 'desk_drawer_pull', 'metal', null, dr); pl.position.set(0, -.01, .016); }
    // modesty panel at the back: pressed vertical ribs, a scuffed lower band
    { const mw = W - .88, mp = new THREE.Group(); mp.name = 'desk_modesty'; g.add(mp); at(mp, 0, D / 2 - .03, .22);
      mp.add(at(K.add(new THREE.BoxGeometry(mw, TOP - .26, .012), body, 'desk_modesty_panel', 'metal', null, mp), 0, 0, (TOP - .26) / 2));
      for (let i = 0; i < 9; i++) { const rib = K.add(new THREE.BoxGeometry(.018, TOP - .32, .006), bodyD, 'desk_modesty_rib', 'metal', null, mp, false); at(rib, -mw / 2 + .06 + i * (mw - .12) / 8, .01, (TOP - .26) / 2); } }
    K.TALLY && K.TALLY.add && K.TALLY.add('tanker_desk');
    return g;
  }
  return { namePlate, fanfoldResume, tankerDesk };
}
