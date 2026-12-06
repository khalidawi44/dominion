const fs = require('fs');
const topo = require('topojson-client');
const d3 = require('d3-geo');
const { Delaunay } = require('d3-delaunay');
const pc = require('polygon-clipping');
const simplify = require('simplify-js');
const { maps, countries } = require('./data.js');

const land50 = require('world-atlas/land-50m.json');
const land110 = require('world-atlas/land-110m.json');

function rings(feature, proj) {
  const out = []; let cur = null;
  const ctx = {
    moveTo(x, y) { cur = [[x, y]]; out.push(cur); },
    lineTo(x, y) { cur.push([x, y]); },
    closePath() { if (cur && cur.length) cur.push(cur[0].slice()); },
    arc() {}, rect() {}
  };
  d3.geoPath(proj, ctx)(feature);
  return out.filter(r => r.length > 3);
}
function pip(pt, rs) { // even-odd
  let inside = false; const [x, y] = pt;
  for (const r of rs) for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
    const [xi, yi] = r[i], [xj, yj] = r[j];
    if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
const R = v => Math.round(v * 10) / 10;

const result = { countries, maps: {} };
for (const [key, m] of Object.entries(maps)) {
  const [x0, y0, x1, y1] = m.bbox;
  const box = { type: 'Polygon', coordinates: [[[x0, y0], [x0, y1], [x1, y1], [x1, y0], [x0, y0]]] };
  let proj = m.conic
    ? d3.geoConicConformal().rotate([-(x0 + x1) / 2, 0]).parallels([y0 + (y1 - y0) * .25, y0 + (y1 - y0) * .75])
    : d3.geoEquirectangular();
  // fit the box in W x H
  const pad = 0;
  proj.fitExtent([[pad, pad], [m.W - pad, m.H - pad]], m.conic ? box : { type: 'MultiPoint', coordinates: [[x0, y0], [x1, y1]] });
  if (!m.conic) {
    // stretch latitudes a little (Miller-like look) by scaling y
  }
  // compute actual extent of projected box
  const c1=proj([x0,y1]),c2=proj([x1,y0]),c3=proj([x0,y0]),c4=proj([x1,y1]);
  const bp = m.conic ? d3.geoPath(proj).bounds(box) : [[c1[0],c1[1]],[c2[0],c2[1]]];
  const W = Math.ceil(bp[1][0] - bp[0][0]), H = Math.ceil(bp[1][1] - bp[0][1]);
  proj.translate([proj.translate()[0] - bp[0][0], proj.translate()[1] - bp[0][1]]);
  proj.clipExtent([[0, 0], [W, H]]);
  const landF = topo.feature(key === 'monde' ? land110 : land50, key === 'monde' ? land110.objects.land : land50.objects.land);
  let lr = rings(landF, proj).map(r => simplify(r.map(([x, y]) => ({ x, y })), key === 'monde' ? 0.9 : 0.7, true).map(p => [p.x, p.y])).filter(r => r.length > 3);
  // keep only rings with non trivial area
  const area = r => { let a = 0; for (let i = 0; i < r.length - 1; i++) a += r[i][0] * r[i + 1][1] - r[i + 1][0] * r[i][1]; return a / 2; };
  lr = lr.filter(r => Math.abs(area(r)) > 6);
  lr.forEach(r => { const f = r[0], l = r[r.length - 1]; if (f[0] !== l[0] || f[1] !== l[1]) r.push(f.slice()); });
  let land = pc.xor(...lr.map(r => [r]));

  const pts = m.cities.map(c => proj([c[1], c[2]]));
  pts.forEach((p, i) => { if (!p) throw new Error('out ' + m.cities[i][0]); });
  const del = Delaunay.from(pts);
  const vor = del.voronoi([0, 0, W, H]);
  const provs = [];
  const landRings = [];
  land.forEach(poly => poly.forEach(r => landRings.push(r)));
  m.cities.forEach((c, i) => {
    const cell = vor.cellPolygon(i);
    let inter = pc.intersection([cell], land);
    // drop tiny fragments
    inter = inter.filter(poly => Math.abs(area(poly[0])) > 4);
    inter = inter.filter(poly => { if (pip(pts[i], [poly[0]])) return true; const r=poly[0]; let cx=0,cy=0; r.forEach(p=>{cx+=p[0];cy+=p[1]}); cx/=r.length; cy/=r.length; return Math.hypot(cx-pts[i][0],cy-pts[i][1]) < m.sea*2.3; });
    const d = inter.map(poly => poly.map(r => 'M' + r.slice(0, -1).map(p => R(p[0]) + ',' + R(p[1])).join('L') + 'Z').join('')).join('');
    let a = inter.reduce((s, poly) => s + Math.abs(area(poly[0])), 0);
    provs.push({ n: c[0], o: c[3], c: c[4] ? 1 : 0, x: R(pts[i][0]), y: R(pts[i][1]), d, a: Math.round(a), nb: [] });
  });
  // adjacency
  const seen = new Set();
  for (let i = 0; i < pts.length; i++) {
    for (const j of del.neighbors(i)) {
      if (j < i) continue;
      const [ax, ay] = pts[i], [bx, by] = pts[j];
      const dist = Math.hypot(bx - ax, by - ay);
      let on = 0, N = 24;
      for (let k = 1; k < N; k++) if (pip([ax + (bx - ax) * k / N, ay + (by - ay) * k / N], landRings)) on++;
      const frac = on / (N - 1);
      let type = null;
      if (frac > 0.8 && dist < m.sea * 4.5) type = 0; else if (dist < m.sea * (frac > 0.3 ? 1.6 : 1)) type = 1;
      if (type === null) continue;
      provs[i].nb.push([j, type]); provs[j].nb.push([i, type]);
    }
  }
  const extra={europe:[['Benghazi','Tripoli',0],['Benghazi','La Canée',1],['Londres','Lille',1],['Bergen','Glasgow',1]],
   monde:[['Halifax','Dublin',1],['New York','Lisbonne',1],['Recife','Dakar',1],['Wellington','Sydney',1],['San Francisco','Tokyo',1],['Rio de Janeiro','Le Cap',1],['Perth','Batavia',1],['Seattle','Juneau',0],['Groenland','Grand Nord',1],['Groenland','Kristiania',1]],
   balkans:[['La Canée','Kalamata',1],['Bari','Durazzo',1],['Bari','Valona',1],['Reggio','Palerme',1],['Rhodes','Aydın',1],['Sébastopol','Kherson',0],['Ancône','Zagreb',1],['Ancône','Trieste',1]]}[key]||[];
  const idx=n=>{const i=provs.findIndex(p=>p.n===n); if(i<0) throw new Error('nom '+n); return i;};
  for(const [a,b,t] of extra){const i=idx(a),j=idx(b); if(!provs[i].nb.some(n=>n[0]===j)){provs[i].nb.push([j,t]);provs[j].nb.push([i,t]);}}
  // coastal
  provs.forEach((p, i) => {
    let sea = 0; for (let k = 0; k < 16; k++) { const ang = k / 16 * Math.PI * 2; if (!pip([p.x + Math.cos(ang) * 30, p.y + Math.sin(ang) * 30], landRings)) sea++; }
    p.k = sea > 0 || p.nb.some(n => n[1]) ? 1 : 0;
  });
  // connectivity check
  const comp = new Array(provs.length).fill(-1); let nc = 0;
  for (let s = 0; s < provs.length; s++) { if (comp[s] >= 0) continue; const st = [s]; comp[s] = nc; while (st.length) { const u = st.pop(); for (const [v] of provs[u].nb) if (comp[v] < 0) { comp[v] = nc; st.push(v); } } nc++; }
  if (nc > 1) {
    for (let c = 1; c < nc; c++) console.log(key, 'isolé:', provs.filter((p, i) => comp[i] === c).map(p => p.n).join(', '));
  }
  // frontières : arête de Voronoï partagée, coupée à la terre
  const E = [];
  for (let i = 0; i < pts.length; i++) {
    const ci = vor.cellPolygon(i);
    for (const j of del.neighbors(i)) {
      if (j < i) continue;
      const cj = vor.cellPolygon(j);
      const com = [];
      for (const p of ci) for (const q of cj) if (Math.abs(p[0]-q[0]) < 0.01 && Math.abs(p[1]-q[1]) < 0.01 && !com.some(c => Math.abs(c[0]-p[0]) < 0.01 && Math.abs(c[1]-p[1]) < 0.01)) com.push(p);
      if (com.length < 2) continue;
      const [a, b] = com; const N = 30; let runs = [], cur = null;
      for (let k = 0; k <= N; k++) {
        const x = a[0] + (b[0]-a[0]) * k / N, y = a[1] + (b[1]-a[1]) * k / N;
        if (pip([x, y], landRings)) { if (!cur) { cur = [[x, y]]; runs.push(cur); } else cur.push([x, y]); } else cur = null;
      }
      const d = runs.filter(r => r.length > 1).map(r => 'M' + R(r[0][0]) + ',' + R(r[0][1]) + 'L' + R(r[r.length-1][0]) + ',' + R(r[r.length-1][1])).join('');
      if (d) E.push([i, j, d]);
    }
  }
  const landD = land.map(poly => poly.map(r => 'M' + r.slice(0, -1).map(p => R(p[0]) + ',' + R(p[1])).join('L') + 'Z').join('')).join('');
  result.maps[key] = { name: m.name, W, H, land: landD, p: provs, e: E };
  console.log(key, W, H, provs.length, 'provs; empty:', provs.filter(p => !p.d).map(p => p.n).join(','), 'size', JSON.stringify(result.maps[key]).length);
}
fs.writeFileSync(require('path').join(__dirname, '..', 'maps.json'), JSON.stringify(result));
