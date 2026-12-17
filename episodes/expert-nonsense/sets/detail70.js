// detail70.js: the surfaces the density gates found empty (the top third of nearly every frame is ceiling; G3 / G5 failed there).
// Every ceiling gets real parts, as a 1970 building has them, merged per material so they cost a handful of draw calls:
//   tileCeiling(K, THREE, o)     suspended acoustic tile: a painted atlas (each tile its own tone, fissures, water stains, one sagging, one missing
//                                and dark, one replaced brighter), the T-bar grid as real geometry, recessed 2x4 troffers with prismatic lenses and
//                                steel frames (lit), sprinkler heads, smoke detectors, return-air grilles, round ceiling speakers, a conduit run.
//   plasterCeiling(K, THREE, o)  popcorn ceiling (swirl stipple, a crack, a stain), crown moulding all round (a real profile), a ceiling medallion.
//   gridCeiling(K, THREE, o)     the TV studio: a pipe grid with hanging fresnels and scoops, cable drops, a catwalk rail (dark, glinting).
//   mergeGroup(THREE, group)     merges every static mesh under a group per material (DENSITY_RULES speed rule); returns the draw calls saved.
// o: { x0, x1, y0, y1, h, seed, tile: [w, d], troffers: [[x, y, rotDeg]], tone, stains, light } (plan metres, Z up).
export function mergeGeoms(THREE, geos) {
  const out = new THREE.BufferGeometry(), attrs = ['position', 'normal', 'uv'], arr = {}; let n = 0; const idx = [];
  for (const a of attrs) arr[a] = [];
  for (let g of geos) { if (!g.index) g = g; const cnt = g.attributes.position.count;
    for (const a of attrs) { const src = g.attributes[a]; if (src) arr[a].push(...src.array); else arr[a].push(...new Array(cnt * (a === 'uv' ? 2 : 3)).fill(0)); }
    if (g.index) for (let i = 0; i < g.index.count; i++) idx.push(g.index.array[i] + n); else for (let i = 0; i < cnt; i++) idx.push(i + n);
    n += cnt; }
  out.setAttribute('position', new THREE.Float32BufferAttribute(arr.position, 3)); out.setAttribute('normal', new THREE.Float32BufferAttribute(arr.normal, 3)); out.setAttribute('uv', new THREE.Float32BufferAttribute(arr.uv, 2)); out.setIndex(idx);
  return out;
}
// merge the static meshes under `group` per material (keeps names off: the merged mesh is named by its first part)
export function mergeGroup(THREE, group, skip = () => false) {
  group.updateMatrixWorld(true); const inv = new THREE.Matrix4().copy(group.matrixWorld).invert(), byMat = new Map(), victims = [];
  group.traverse(o => { if (!o.isMesh || o.isInstancedMesh || skip(o) || o.geometry.attributes.color || o.morphTargetInfluences || Array.isArray(o.material)) return;
    const k = o.material.uuid + (o.castShadow ? 's' : ''); if (!byMat.has(k)) byMat.set(k, { mat: o.material, list: [], shadow: o.castShadow, name: o.name, role: o.userData.role });
    const g = o.geometry.clone().applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld)); if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    if (!g.attributes.normal) g.computeVertexNormals(); byMat.get(k).list.push(g); victims.push(o); });
  let saved = 0;
  for (const { mat, list, shadow, name, role } of byMat.values()) { if (list.length < 2) { continue; }
    const m = new THREE.Mesh(mergeGeoms(THREE, list), mat); m.name = name + '_merged'; m.userData.role = role; m.castShadow = shadow; m.receiveShadow = true; group.add(m); saved += list.length - 1;
    list.forEach(g => g.dispose()); }
  for (const o of victims) { const k = o.material.uuid + (o.castShadow ? 's' : ''); if (byMat.get(k).list.length >= 2 || true) { if (byMat.get(k).list.length >= 2) o.parent.remove(o); } }
  return saved;
}

export function makeDetail(K, THREE) {
  const { cnv } = K; let s = 5; const rnd = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }, rr = (a, b) => a + (b - a) * rnd();
  const V = (x, y, z) => new THREE.Vector3(x, z, -y);   // plan -> three
  const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .6, ...o });
  // a geometry placed at plan (x, y, z), optional yaw (deg)
  const place = (geo, x, y, z, yaw = 0, rx = 0) => { const g = geo.clone(); if (rx) g.rotateX(rx); if (yaw) g.rotateY(yaw * Math.PI / 180); g.translate(x, z, -y); return g; };
  const finish = (geos, mat, name, role, parent, shadow = false) => { if (!geos.length) return null; const m = new THREE.Mesh(mergeGeoms(THREE, geos), mat); m.name = name; m.userData.role = role; m.castShadow = shadow; m.receiveShadow = true; parent.add(m); K.TALLY && K.TALLY.add && K.TALLY.add(name, geos.length); return m; };

  // ------------------------------------------------------------------ suspended acoustic tile ceiling
  function tileCeiling(o) {
    s = o.seed || 11; const g = new THREE.Group(); g.name = 'ceiling_' + (o.name || 'tile'); (o.parent || K.scene).add(g);
    const { x0, x1, y0, y1, h } = o, [tw, td] = o.tile || [1.2, .6], W = x1 - x0, D = y1 - y0, nx = Math.round(W / tw), ny = Math.round(D / td);
    const tone = new THREE.Color(o.tone || '#e9e4d6'), PX = Math.min(2048, Math.max(512, Math.round(Math.max(W, D) * 140)));
    const pxW = Math.round(PX * W / Math.max(W, D)), pxD = Math.round(PX * D / Math.max(W, D)), cw = pxW / nx, cd = pxD / ny;
    const troff = new Set((o.troffers || []).map(([x, y]) => Math.floor((x - x0) / tw) + ',' + Math.floor((y - y0) / td)));
    const missing = o.missing ?? 1, odd = [];
    for (let i = 0; i < 2 + missing; i++) odd.push(Math.floor(rr(0, nx)) + ',' + Math.floor(rr(0, ny)));
    const tex = cnv(pxW, pxD, (c, w, hh) => {
      for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const k = i + ',' + j, x = i * cw, y = j * cd, l = rr(-.035, .035);
        const col = tone.clone().offsetHSL(0, rr(-.02, .02), l + (k === odd[1] ? .05 : 0) + (k === odd[2] ? -.06 : 0)); c.fillStyle = '#' + col.getHexString(); c.fillRect(x, y, cw, cd);
        if (missing && k === odd[0]) { c.fillStyle = '#1c1814'; c.fillRect(x + 2, y + 2, cw - 4, cd - 4); c.fillStyle = 'rgba(120,110,90,.5)'; for (let q = 0; q < 5; q++) c.fillRect(x + rr(4, cw - 20), y + rr(4, cd - 6), rr(8, 30), 2); continue; }
        // fissured mineral fibre: worm-like fissures and pinholes, at a scale that reads at 5 m (not a fine weave: that aliases)
        c.strokeStyle = `rgba(90,80,64,${rr(.12, .22)})`; c.lineWidth = Math.max(1, cw / 140);
        for (let q = 0; q < cw * cd / 70; q++) { const px = x + rr(3, cw - 3), py = y + rr(3, cd - 3), a = rr(0, 6.3), L = rr(1.5, Math.max(3, cw / 40)); c.beginPath(); c.moveTo(px, py); c.quadraticCurveTo(px + Math.cos(a + 1) * L, py + Math.sin(a + 1) * L, px + Math.cos(a) * L * 1.6, py + Math.sin(a) * L * 1.6); c.stroke(); }
        // the tile's bevelled edge (a soft shadow line inside the grid)
        c.fillStyle = 'rgba(60,50,40,.22)'; c.fillRect(x, y + cd - Math.max(2, cd / 30), cw, Math.max(2, cd / 30)); c.fillRect(x + cw - Math.max(2, cw / 50), y, Math.max(2, cw / 50), cd);
        c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(x, y, cw, Math.max(1, cd / 50)); }
      // water stains: tea-coloured rings, two or three, one big over the coffee urn / radiator
      for (let q = 0; q < (o.stains ?? 3); q++) { const sx = rr(.1, .9) * w, sy = rr(.1, .9) * hh, r = rr(.4, 1.2) * cw;
        for (let k = 0; k < 4; k++) { c.strokeStyle = `rgba(150,110,50,${.22 - k * .04})`; c.lineWidth = Math.max(2, cw / 30); c.beginPath(); c.ellipse(sx, sy, r * (1 - k * .18), r * .7 * (1 - k * .18), rr(0, 3), 0, 7); c.stroke(); }
        c.fillStyle = 'rgba(160,120,60,.10)'; c.beginPath(); c.ellipse(sx, sy, r, r * .7, 0, 0, 7); c.fill(); }
      // the smoker's yellowing toward the walls
      const gr = c.createRadialGradient(w / 2, hh / 2, Math.min(w, hh) * .2, w / 2, hh / 2, Math.max(w, hh) * .7); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(150,120,60,.16)'); c.fillStyle = gr; c.fillRect(0, 0, w, hh);
    }, false);
    const tiles = new THREE.Mesh(new THREE.PlaneGeometry(W, D), std('#ffffff', { map: tex, roughness: .95 })); tiles.rotation.x = Math.PI / 2; tiles.position.copy(V((x0 + x1) / 2, (y0 + y1) / 2, h - .012)); tiles.name = 'ceiling_tiles'; tiles.userData.role = 'plaster'; tiles.receiveShadow = true; g.add(tiles);
    // the T-bar grid (white enamel, 24 mm face, 3 cm web) as real geometry; one sagging tile hangs below the grid
    const tb = [], mainY = new THREE.BoxGeometry(W, .03, .024), crossX = new THREE.BoxGeometry(.024, .03, D);
    for (let j = 0; j <= ny; j++) if (y0 + j * td <= y1 - .012) tb.push(place(mainY, (x0 + x1) / 2, y0 + j * td, h - .027));   // only inside the room: a bar past the
    for (let i = 0; i <= nx; i++) if (x0 + i * tw <= x1 - .012) tb.push(place(crossX, x0 + i * tw, (y0 + y1) / 2, h - .027));   // last module poked through the wall (the line across the hall clock)
    finish(tb, std('#f2efe6', { roughness: .4, metalness: .2 }), 'ceiling_tbar', 'metal', g);
    { const [i, j] = odd[1].split(',').map(Number); const sag = new THREE.Mesh(new THREE.BoxGeometry(tw - .03, .016, td - .03), std('#e6dfcc', { roughness: 1 })); sag.position.copy(V(x0 + (i + .5) * tw, y0 + (j + .5) * td, h - .07)); sag.rotation.z = .06; sag.rotation.x = .04; sag.name = 'ceiling_sag_tile'; g.add(sag); }
    // troffers: 2x4 recessed fluorescents, steel frame, prismatic lens (lit), a dead tube in one
    const lensTex = cnv(64, 128, (c, w, hh) => { c.fillStyle = '#fffaf0'; c.fillRect(0, 0, w, hh); c.fillStyle = 'rgba(200,200,190,.35)'; for (let y = 0; y < hh; y += 4) for (let x = (y / 4) % 2 * 2; x < w; x += 4) c.fillRect(x, y, 2, 2); c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect(w * .25, 0, 4, hh); c.fillRect(w * .7, 0, 4, hh); }, true);
    const lensOn = std('#f4efe2', { map: lensTex, emissive: o.light || '#fff2d8', emissiveMap: lensTex, emissiveIntensity: .75, roughness: .3 }) /* lit, but below the bloom: a lens, not a sun */, lensOff = std('#9a988f', { map: lensTex, roughness: .4 });
    const frm = [], lensA = [], lensB = [];
    (o.troffers || []).forEach(([x, y, rot = 0], i) => { const lw = rot ? td : tw, ld = rot ? tw : td;
      for (const [w2, d2, ox, oy] of [[lw, .03, 0, -ld / 2], [lw, .03, 0, ld / 2], [.03, ld, -lw / 2, 0], [.03, ld, lw / 2, 0]]) frm.push(place(new THREE.BoxGeometry(w2, .05, d2), x + ox, y + oy, h - .035));
      const pl = new THREE.PlaneGeometry(lw - .06, ld - .06); pl.rotateX(Math.PI / 2); pl.translate(x, h - .055, -y); (i === (o.deadTube ?? 2) ? lensB : lensA).push(pl); });
    finish(frm, std('#e8e6df', { metalness: .4, roughness: .35 }), 'troffer_frame', 'metal', g); finish(lensA, lensOn, 'troffer_lens', 'plastic', g); finish(lensB, lensOff, 'troffer_lens_dead', 'plastic', g);
    // sprinklers, smoke detectors, return grilles, ceiling speakers, scattered over the grid (not on lights), in clusters by the walls
    const chrome = new THREE.MeshPhysicalMaterial({ color: '#d8dce0', metalness: 1, roughness: .22 }), sprA = [], sprB = [], det = [], gril = [], spk = [];
    const free = (x, y) => !(o.troffers || []).some(([tx, ty]) => Math.abs(tx - x) < tw * .7 && Math.abs(ty - y) < td * .9);
    const nS = Math.round(W * D / 5);
    for (let q = 0; q < nS; q++) { const x = rr(x0 + .4, x1 - .4), y = rr(y0 + .4, y1 - .4); if (!free(x, y)) continue;
      sprA.push(place(new THREE.CylinderGeometry(.03, .03, .012, 14), x, y, h - .03)); sprB.push(place(new THREE.CylinderGeometry(.006, .006, .05, 8), x, y, h - .055)); sprB.push(place(new THREE.CylinderGeometry(.022, .022, .004, 12), x, y, h - .082)); }
    for (let q = 0; q < Math.max(2, Math.round(W * D / 40)); q++) { const x = rr(x0 + .6, x1 - .6), y = rr(y0 + .6, y1 - .6); if (!free(x, y)) continue; det.push(place(new THREE.CylinderGeometry(.07, .075, .04, 20), x, y, h - .032)); det.push(place(new THREE.CylinderGeometry(.04, .05, .012, 16), x, y, h - .058)); }
    for (let q = 0; q < Math.max(2, Math.round(W * D / 30)); q++) { const i = Math.floor(rr(0, nx)), j = Math.floor(rr(0, ny)), x = x0 + (i + .5) * tw, y = y0 + (j + .5) * td; if (!free(x, y) || troff.has(i + ',' + j)) continue;
      for (let k = 0; k < 9; k++) gril.push(place(new THREE.BoxGeometry(td * .85, .02, .012), x, y - td * .4 + k * td * .1, h - .03));
      gril.push(place(new THREE.BoxGeometry(td * .92, .015, td * .92), x, y, h - .02)); }
    for (let q = 0; q < Math.max(1, Math.round(W * D / 60)); q++) { const x = rr(x0 + 1, x1 - 1), y = rr(y0 + 1, y1 - 1); if (!free(x, y)) continue; spk.push(place(new THREE.CylinderGeometry(.16, .16, .015, 28), x, y, h - .02)); for (let k = -3; k <= 3; k++) spk.push(place(new THREE.BoxGeometry(.26 * Math.cos(Math.asin(k / 4)), .01, .012), x, y + k * .035, h - .03)); }
    finish(sprA, chrome, 'sprinkler_escutcheon', 'metal', g); finish(sprB, std('#c8a050', { metalness: .9, roughness: .3 }), 'sprinkler_head', 'metal', g);
    finish(det, std('#f4f2ea', { roughness: .5 }), 'smoke_detector', 'plastic', g); finish(gril, std('#dcd8cc', { metalness: .3, roughness: .5 }), 'return_grille', 'metal', g); finish(spk, std('#bdb8ac', { roughness: .7 }), 'ceiling_speaker', 'plastic', g);
    // a conduit run along one wall with straps, into a junction box
    if (o.conduit !== false) { const cd2 = [], yC = y1 - .25; cd2.push(place(new THREE.CylinderGeometry(.012, .012, W - .4, 8).rotateZ(Math.PI / 2), (x0 + x1) / 2, yC, h - .06)); for (let x = x0 + .4; x < x1 - .3; x += .9) cd2.push(place(new THREE.BoxGeometry(.03, .04, .05), x, yC, h - .045)); cd2.push(place(new THREE.BoxGeometry(.12, .1, .12), x0 + .3, yC, h - .08));
      finish(cd2, std('#9aa0a4', { metalness: .7, roughness: .4 }), 'conduit', 'metal', g); }
    return g;
  }

  // ------------------------------------------------------------------ plaster (popcorn) ceiling with crown moulding and medallion
  function plasterCeiling(o) {
    s = o.seed || 13; const g = new THREE.Group(); g.name = 'ceiling_plaster'; (o.parent || K.scene).add(g);
    const { x0, x1, y0, y1, h } = o, W = x1 - x0, D = y1 - y0, base = new THREE.Color(o.tone || '#efe6d2');
    const tex = cnv(1024, Math.round(1024 * D / W), (c, w, hh) => { c.fillStyle = '#' + base.getHexString(); c.fillRect(0, 0, w, hh);
      for (let i = 0; i < w * hh / 90; i++) { const v = rr(-1, 1); c.fillStyle = v > 0 ? `rgba(255,255,255,${v * .22})` : `rgba(90,70,40,${-v * .2})`; c.beginPath(); c.arc(rr(0, w), rr(0, hh), rr(1, 3.2), 0, 7); c.fill(); }
      for (let i = 0; i < 26; i++) { c.strokeStyle = `rgba(110,90,60,${rr(.08, .16)})`; c.lineWidth = rr(3, 6); c.beginPath(); const cx = rr(0, w), cy = rr(0, hh), r = rr(30, 90); c.arc(cx, cy, r, rr(0, 3), rr(3, 6)); c.stroke(); }   // trowel swirls
      c.strokeStyle = 'rgba(70,55,40,.45)'; c.lineWidth = 2; c.beginPath(); let px = w * .2, py = hh * .3; c.moveTo(px, py); for (let i = 0; i < 18; i++) { px += rr(4, 22); py += rr(-12, 12); c.lineTo(px, py); } c.stroke();   // a crack
      for (let k = 0; k < 4; k++) { c.strokeStyle = `rgba(150,110,50,${.24 - k * .05})`; c.lineWidth = 6; c.beginPath(); c.ellipse(w * .78, hh * .66, 90 - k * 16, 60 - k * 10, .4, 0, 7); c.stroke(); }   // a leak stain
      const gr = c.createRadialGradient(w / 2, hh / 2, 50, w / 2, hh / 2, w * .7); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(140,110,60,.2)'); c.fillStyle = gr; c.fillRect(0, 0, w, hh); }, false);
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(W, D), std('#ffffff', { map: tex, roughness: 1 })); pl.rotation.x = Math.PI / 2; pl.position.copy(V((x0 + x1) / 2, (y0 + y1) / 2, h - .006)); pl.name = 'ceiling_popcorn'; pl.userData.role = 'plaster'; pl.receiveShadow = true; g.add(pl);
    // crown moulding: an ogee-ish profile run along the four walls (cove + fillet + bead)
    const prof = new THREE.Shape(); prof.moveTo(0, 0); prof.lineTo(.012, 0); prof.quadraticCurveTo(.02, -.05, .07, -.06); prof.lineTo(.09, -.07); prof.lineTo(.11, -.07); prof.lineTo(.11, -.085); prof.lineTo(0, -.085); prof.closePath();
    const mats = std(o.trim || '#f4ecd8', { roughness: .55 }), run = [];
    const runAlong = (L, x, y, yaw) => { const geo = new THREE.ExtrudeGeometry(prof, { depth: L, bevelEnabled: false, curveSegments: 6 }); geo.translate(0, 0, -L / 2); geo.rotateY(Math.PI / 2); geo.translate(0, 0, 0); geo.rotateY(yaw * Math.PI / 180); geo.translate(x, h, -y); run.push(geo); };
    runAlong(W, (x0 + x1) / 2, y1, -180); runAlong(W, (x0 + x1) / 2, y0, 0); runAlong(D, x0, (y0 + y1) / 2, -90); runAlong(D, x1, (y0 + y1) / 2, 90);   // total turn: north -90, south 90, west 0, east 180 (profile out of each wall)
    finish(run, mats, 'crown_moulding', 'plaster', g, false);
    if (o.medallion) { const [mx, my] = o.medallion, med = []; for (const [r, t] of [[.32, .015], [.26, .025], [.19, .035], [.1, .05]]) med.push(place(new THREE.CylinderGeometry(r, r * 1.02, t, 40), mx, my, h - t / 2)); for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2; med.push(place(new THREE.SphereGeometry(.022, 8, 6), mx + Math.cos(a) * .29, my + Math.sin(a) * .29, h - .018)); } finish(med, mats, 'ceiling_medallion', 'plaster', g); }
    return g;
  }

  // ------------------------------------------------------------------ TV studio lighting grid
  function gridCeiling(o) {
    s = o.seed || 17; const g = new THREE.Group(); g.name = 'studio_grid'; (o.parent || K.scene).add(g);
    const { x0, x1, y0, y1, h } = o, pipe = [], lampBody = [], lampLens = [], drops = [], z = h - .5;
    for (let y = y0 + .6; y < y1; y += 1.2) pipe.push(place(new THREE.CylinderGeometry(.024, .024, x1 - x0, 10).rotateZ(Math.PI / 2), (x0 + x1) / 2, y, z));
    for (let x = x0 + .6; x < x1; x += 2.4) pipe.push(place(new THREE.CylinderGeometry(.024, .024, y1 - y0, 10).rotateX(Math.PI / 2), x, (y0 + y1) / 2, z - .05));
    for (let x = x0 + 1; x < x1 - .5; x += 1.1) for (let y = y0 + .6; y < y1; y += 2.4) { if (rnd() < .3) continue; const yy = y, xx = x + rr(-.2, .2), dz = rr(.25, .5), tilt = rr(.4, .9);
      pipe.push(place(new THREE.BoxGeometry(.03, dz, .03), xx, yy, z - dz / 2));
      const body = new THREE.CylinderGeometry(.11, .13, .28, 14); body.rotateX(tilt); lampBody.push(place(body, xx, yy, z - dz - .12));
      const ring = new THREE.CylinderGeometry(.1, .1, .02, 14); ring.translate(0, -.15, 0); ring.rotateX(tilt); lampLens.push(place(ring, xx, yy, z - dz - .12));
      drops.push(place(new THREE.CylinderGeometry(.006, .006, h - z + dz, 5), xx + .08, yy, z - dz / 2 + (h - z) / 2)); }
    finish(pipe, std('#6a6a70', { metalness: .8, roughness: .35 }), 'grid_pipe', 'metal', g); finish(lampBody, std('#1e1e24', { metalness: .5, roughness: .4 }), 'grid_fresnel', 'metal', g);
    finish(lampLens, std('#3a3428', { emissive: '#fff1d0', emissiveIntensity: .6 }), 'grid_fresnel_lens', 'metal', g); finish(drops, std('#121214', { roughness: .8 }), 'grid_cable', 'plastic', g);
    return g;
  }

  // ------------------------------------------------------------------ wall trim: wainscot panels below a chair rail, a picture rail, a baseboard
  // o: { axis: 'x'|'y' (the wall runs along), at: the wall's other coordinate, side: +1|-1 (which way the room is), a0, a1, h: chair-rail height,
  //      col: paint, skip: [[a, b]] (doors, furniture), pr: picture-rail height or 0 }
  function wallTrim(o) {
    const g = new THREE.Group(); g.name = 'wall_trim'; (o.parent || K.scene).add(g); const h = o.h ?? .9, pw = o.panel ?? .62, d = .018, side = o.side ?? 1;
    const P = (a, off, z) => o.axis === 'x' ? [a, o.at + side * off, z] : [o.at + side * off, a, z];
    const runGeo = (len, th, ht) => o.axis === 'x' ? new THREE.BoxGeometry(len, ht, th) : new THREE.BoxGeometry(th, ht, len);
    const skip = a => (o.skip || []).some(([p0, p1]) => a > p0 && a < p1);
    const rail = [], frames = [], infill = [];
    const segs = []; { let a = o.a0; const cuts = [...(o.skip || [])].sort((p, q) => p[0] - q[0]); for (const [p0, p1] of cuts) { if (p0 > a) segs.push([a, Math.min(p0, o.a1)]); a = Math.max(a, p1); } if (a < o.a1) segs.push([a, o.a1]); }
    for (const [s0, s1] of segs) { const L = s1 - s0, mid = (s0 + s1) / 2; if (L < .15) continue;
      rail.push(place(runGeo(L, .03, .05), ...P(mid, .015, h))); rail.push(place(runGeo(L, .02, .016), ...P(mid, .03, h + .03)));   // chair rail with a nosing
      rail.push(place(runGeo(L, .022, .13), ...P(mid, .011, .065))); rail.push(place(runGeo(L, .03, .02), ...P(mid, .015, .14)));       // baseboard + cap
      if (o.pr) rail.push(place(runGeo(L, .025, .035), ...P(mid, .012, o.pr)));
      const n = Math.max(1, Math.round(L / pw)), w = L / n;
      for (let i = 0; i < n; i++) { const c = s0 + (i + .5) * w, iw = w - .12, ih = h - .34, zc = .17 + (h - .2) / 2 - .02;
        infill.push(place(runGeo(iw, .006, ih), ...P(c, .006, zc)));
        for (const [len, ht, da, dz] of [[iw + .03, .022, 0, ih / 2], [iw + .03, .022, 0, -ih / 2]]) frames.push(place(runGeo(len, d, ht), ...P(c + da, d / 2, zc + dz)));
        for (const sx of [-1, 1]) frames.push(place(o.axis === 'x' ? new THREE.BoxGeometry(.022, ih, d) : new THREE.BoxGeometry(d, ih, .022), ...P(c + sx * iw / 2, d / 2, zc))); } }
    const col = new THREE.Color(o.col || '#e8dcc0');
    finish(rail, std('#' + col.clone().offsetHSL(0, 0, -.08).getHexString(), { roughness: .45 }), 'chair_rail', 'wood', g);
    finish(frames, std('#' + col.clone().offsetHSL(0, 0, -.04).getHexString(), { roughness: .5 }), 'wainscot_frame', 'wood', g);
    finish(infill, std('#' + col.clone().offsetHSL(0, 0, -.12).getHexString(), { roughness: .7 }), 'wainscot_panel', 'wood', g);
    return g;
  }
  return { tileCeiling, plasterCeiling, gridCeiling, wallTrim };
}
