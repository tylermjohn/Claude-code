// The valley and the cloth, drawn on canvas.
(function () {
  'use strict';

  // One light per act: sky top, sky low, far hill, mid hill, near hill, ground, water, lamp.
  const lights = [
    ['#e9a86a', '#f7dfae', '#d4a27c', '#a98658', '#6f7444', '#3f4a30', '#9fc0b4', '#ffe9a8'],
    ['#c9744f', '#f3c58a', '#b97b62', '#8f6248', '#6a5a38', '#3d3a2a', '#c9a78a', '#ffe2a0'],
    ['#7d5470', '#e39a78', '#94607a', '#6f4660', '#54384a', '#2f2634', '#a87c88', '#ffd692'],
    ['#56687c', '#b9c0c0', '#75838f', '#566471', '#414c58', '#262e39', '#8496a1', '#ffd9a0'],
    ['#1f2a4d', '#6b6f98', '#3d4674', '#2d355c', '#222847', '#151a30', '#3b4673', '#ffdf9e'],
  ];
  const water = [1.02, 0.93, 0.86, 0.79, 0.71];

  function rng(seed) { let n = seed; return () => ((n = (n * 16807) % 2147483647) - 1) / 2147483646; }
  function mix(a, b, k) {
    const h = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b);
    return 'rgb(' + p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',') + ')';
  }

  // Places on the valley floor, as fractions of the picture.
  const places = {
    tower: [0.5, 0.515, 'The tower'], mill: [0.31, 0.79, 'The mill'], farm: [0.17, 0.55, 'Top Harrow'],
    lower: [0.82, 0.7, 'Lower Harrow'], forge: [0.76, 0.52, 'The forge'], inn: [0.57, 0.72, 'The inn'], school: [0.3, 0.63, 'The school'],
  };

  function hill(c, w, h, base, amp, seed, fill, steps) {
    const r = rng(seed), pts = [];
    for (let i = 0; i <= steps; i++) pts.push([w * i / steps, h * (base - amp * (0.25 + 0.75 * r()) * (0.55 + 0.9 * Math.abs(i / steps - 0.5)))]);
    c.beginPath(); c.moveTo(0, h); c.lineTo(0, pts[0][1]);
    for (let i = 0; i < steps; i++) {
      const mx = (pts[i][0] + pts[i + 1][0]) / 2;
      c.bezierCurveTo(mx, pts[i][1], mx, pts[i + 1][1], pts[i + 1][0], pts[i + 1][1]);
    }
    c.lineTo(w, h); c.closePath(); c.fillStyle = fill; c.fill();
  }

  function tree(c, x, y, s, dark, light, bare) {
    c.strokeStyle = dark; c.lineWidth = s * 0.09; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - s * 0.6); c.stroke();
    if (bare) {
      c.lineWidth = s * 0.045;
      c.beginPath();
      for (const [a, b, e] of [[0.3, -0.32, 0.72], [0.4, 0.34, 0.8], [0.55, -0.2, 1], [0.55, 0.16, 1.02], [0.6, 0, 1.12]]) {
        c.moveTo(x, y - s * a); c.quadraticCurveTo(x + b * s * 0.5, y - s * (a + 0.1), x + b * s, y - s * e);
      }
      c.stroke();
      return;
    }
    for (const [dx, dy, r, col] of [[0, -0.8, 0.36, dark], [-0.2, -0.62, 0.27, dark], [0.22, -0.6, 0.27, dark], [-0.09, -0.88, 0.22, light]]) {
      c.fillStyle = col; c.beginPath(); c.arc(x + dx * s, y + dy * s, r * s, 0, 7); c.fill();
    }
  }

  function house(c, x, y, s, wall, roof, snow, chimney) {
    c.fillStyle = 'rgba(0,0,0,.16)'; c.beginPath(); c.ellipse(x + s * 0.2, y, s * 0.95, s * 0.12, 0, 0, 7); c.fill();
    c.fillStyle = wall[0]; c.fillRect(x - s * 0.62, y - s * 0.62, s * 0.42, s * 0.62);
    c.fillStyle = wall[1]; c.fillRect(x - s * 0.2, y - s * 0.62, s * 0.86, s * 0.62);
    c.fillStyle = wall[0];
    c.beginPath(); c.moveTo(x - s * 0.62, y - s * 0.61); c.lineTo(x - s * 0.41, y - s * 1.05); c.lineTo(x - s * 0.2, y - s * 0.61); c.fill();
    if (chimney) { c.fillStyle = wall[1]; c.fillRect(x + s * 0.38, y - s * 1.2, s * 0.14, s * 0.3); }
    c.fillStyle = roof;
    c.beginPath(); c.moveTo(x - s * 0.44, y - s * 1.08); c.lineTo(x + s * 0.5, y - s * 1.08); c.lineTo(x + s * 0.74, y - s * 0.58); c.lineTo(x - s * 0.2, y - s * 0.58); c.closePath(); c.fill();
    if (snow) { c.fillStyle = '#d9ddec'; c.beginPath(); c.moveTo(x - s * 0.44, y - s * 1.1); c.lineTo(x + s * 0.5, y - s * 1.1); c.lineTo(x + s * 0.66, y - s * 0.76); c.lineTo(x - s * 0.3, y - s * 0.8); c.closePath(); c.fill(); }
    c.fillStyle = roof; c.fillRect(x + s * 0.32, y - s * 0.36, s * 0.16, s * 0.36);
  }

  function church(c, x, y, s, wall, roof, lamp, snow) {
    c.fillStyle = wall[1]; c.fillRect(x + s * 0.2, y - s * 0.75, s * 1.35, s * 0.75);
    c.fillStyle = roof; c.beginPath(); c.moveTo(x + s * 0.2, y - s * 1.2); c.lineTo(x + s * 1.4, y - s * 1.2); c.lineTo(x + s * 1.65, y - s * 0.72); c.lineTo(x + s * 0.2, y - s * 0.72); c.fill();
    if (snow) { c.fillStyle = '#d9ddec'; c.beginPath(); c.moveTo(x + s * 0.2, y - s * 1.22); c.lineTo(x + s * 1.4, y - s * 1.22); c.lineTo(x + s * 1.52, y - s * 1); c.lineTo(x + s * 0.2, y - s * 0.95); c.fill(); }
    c.fillStyle = wall[1]; c.fillRect(x - s * 0.32, y - s * 2.3, s * 0.68, s * 2.3);
    c.fillStyle = wall[0]; c.fillRect(x - s * 0.32, y - s * 2.3, s * 0.24, s * 2.3);
    c.fillStyle = wall[1];
    for (let i = 0; i < 4; i++) c.fillRect(x - s * 0.32 + i * s * 0.19, y - s * 2.42, s * 0.11, s * 0.13);
    c.fillStyle = lamp;
    c.beginPath(); c.arc(x + s * 0.12, y - s * 1.88, s * 0.11, Math.PI, 0); c.rect(x + s * 0.01, y - s * 1.88, s * 0.22, s * 0.3); c.fill();
    c.fillStyle = roof;
    for (let i = 0; i < 3; i++) c.fillRect(x + s * 0.01, y - s * (1.84 - i * 0.1), s * 0.22, s * 0.035);
    for (let i = 0; i < 3; i++) { c.fillStyle = mix('#5a4a4a', '#000000', 0.2); c.beginPath(); c.arc(x + s * (0.55 + i * 0.36), y - s * 0.4, s * 0.075, Math.PI, 0); c.rect(x + s * (0.475 + i * 0.36), y - s * 0.4, s * 0.15, s * 0.22); c.fill(); }
  }

  const cache = new Map();
  function valley(w, h, act, dpr) {
    const id = [w, h, act, dpr].join();
    if (cache.has(id)) return cache.get(id);
    if (cache.size > 6) cache.clear();
    const cv = document.createElement('canvas');
    cv.width = Math.max(1, w * dpr); cv.height = Math.max(1, h * dpr);
    const c = cv.getContext('2d');
    c.scale(dpr, dpr);
    const L = lights[act], unit = Math.min(w * 0.075, h * 0.062), night = act === 4, snow = night;
    let g = c.createLinearGradient(0, 0, 0, h * 0.55);
    g.addColorStop(0, L[0]); g.addColorStop(1, L[1]);
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    const r = rng(7);
    if (night) { c.fillStyle = '#e9e6f5'; for (let i = 0; i < 110; i++) { c.globalAlpha = 0.25 + r() * 0.6; c.beginPath(); c.arc(r() * w, r() * h * 0.36, 0.5 + r() * 0.9, 0, 7); c.fill(); } c.globalAlpha = 1; }
    // Sun or moon, and long flat clouds.
    const sx = w * [0.72, 0.66, 0.3, 0.42, 0.76][act], sy = h * [0.17, 0.25, 0.31, 0.16, 0.13][act], sr = unit * (night ? 0.75 : 1.15);
    c.globalAlpha = 0.18; c.fillStyle = L[7]; c.beginPath(); c.arc(sx, sy, sr * 2.1, 0, 7); c.fill();
    c.globalAlpha = act === 3 ? 0.4 : 0.95; c.beginPath(); c.arc(sx, sy, sr, 0, 7); c.fill(); c.globalAlpha = 1;
    c.fillStyle = mix(L[1], '#ffffff', night ? 0.05 : 0.3);
    for (let i = 0; i < 7; i++) {
      const x = r() * w, y = h * (0.07 + r() * 0.24), l = w * (0.08 + r() * 0.16);
      c.globalAlpha = night ? 0.12 : 0.4;
      c.beginPath(); c.ellipse(x, y, l, unit * 0.13, 0, 0, 7); c.ellipse(x + l * 0.3, y - unit * 0.12, l * 0.5, unit * 0.13, 0, 0, 7); c.fill();
    }
    c.globalAlpha = 1;
    hill(c, w, h, 0.45, 0.17, 11, mix(L[2], L[1], 0.42), 6);
    hill(c, w, h, 0.49, 0.15, 29, L[2], 5);
    hill(c, w, h, 0.545, 0.13, 53, L[3], 6);
    // Field walls stitched across the middle hill.
    c.strokeStyle = mix(L[3], L[4], 0.55); c.lineWidth = Math.max(1, unit * 0.045);
    for (let i = 0; i < 9; i++) { const x = w * (i / 8), d = x < w / 2 ? 1 : -1; c.beginPath(); c.moveTo(x, h * 0.525); c.quadraticCurveTo(x + d * w * 0.03, h * 0.56, x + d * w * 0.1, h * 0.6); c.stroke(); }
    hill(c, w, h, 0.62, 0.1, 83, L[4], 5);
    // Church knoll, then the valley floor.
    c.fillStyle = mix(L[4], L[3], 0.35); c.beginPath(); c.ellipse(w * 0.52, h * 0.66, w * 0.27, h * 0.15, 0, 0, 7); c.fill();
    g = c.createLinearGradient(0, h * 0.58, 0, h);
    g.addColorStop(0, mix(L[4], L[3], 0.2)); g.addColorStop(1, L[5]);
    c.fillStyle = g; c.beginPath(); c.moveTo(0, h * 0.6); c.quadraticCurveTo(w * 0.5, h * 0.66, w, h * 0.59); c.lineTo(w, h); c.lineTo(0, h); c.fill();
    if (snow) { c.globalAlpha = 0.16; c.fillStyle = '#cfd6ff'; c.fillRect(0, h * 0.6, w, h * 0.4); c.globalAlpha = 1; }
    // Plough lines and the river.
    c.strokeStyle = mix(L[4], L[5], 0.5); c.lineWidth = 1.2;
    for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(w * (0.02 + i * 0.028), h * 0.67); c.quadraticCurveTo(w * (i * 0.024), h * 0.72, w * (-0.06 + i * 0.022), h * 0.77); c.stroke(); }
    c.fillStyle = L[6];
    c.beginPath(); c.moveTo(w * 0.63, h * 0.625);
    c.bezierCurveTo(w * 0.72, h * 0.69, w * 0.4, h * 0.72, w * 0.43, h * 0.8); c.bezierCurveTo(w * 0.46, h * 0.88, w * 0.62, h * 0.9, w * 0.56, h * 1.02);
    c.lineTo(w * 0.72, h * 1.02); c.bezierCurveTo(w * 0.76, h * 0.88, w * 0.55, h * 0.87, w * 0.51, h * 0.8); c.bezierCurveTo(w * 0.48, h * 0.73, w * 0.78, h * 0.7, w * 0.645, h * 0.625);
    c.fill();
    // Trees behind, village, trees in front.
    const wood = [mix(L[4], L[5], 0.75), mix(L[4], L[act < 2 ? 0 : 3], act === 1 ? 0.55 : 0.4)], bare = act > 2;
    for (let i = 0; i < 26; i++) { const x = r() * w; tree(c, x, h * (0.595 + r() * 0.03), unit * (0.45 + r() * 0.4), wood[0], wood[1], bare); }
    const wall = night ? ['#4a5280', '#333a63'] : [mix(L[1], '#ffffff', 0.35), mix(L[1], L[4], 0.42)];
    const roof = mix(L[5], L[3], 0.25);
    const p = places;
    church(c, w * p.tower[0], h * p.tower[1] + unit * 0.35, unit * 1.05, wall, roof, L[7], snow);
    for (const [x, y, s] of [[0.1, 0.665, 0.8], [0.4, 0.665, 0.75], [0.66, 0.655, 0.75], [0.93, 0.625, 0.75], [0.7, 0.79, 0.9], [0.17, 0.75, 0.9]]) house(c, w * x, h * y, unit * s, wall, roof, snow, x > 0.5);
    for (const k of ['farm', 'forge', 'school', 'lower', 'inn', 'mill']) house(c, w * p[k][0], h * p[k][1], unit * (k === 'mill' || k === 'inn' ? 1.25 : 1.05), wall, roof, snow, true);
    c.strokeStyle = roof; c.lineWidth = unit * 0.09; // mill wheel
    const mx = w * p.mill[0] + unit * 0.98, my = h * p.mill[1] - unit * 0.3;
    c.beginPath(); c.arc(mx, my, unit * 0.42, 0, 7); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4; c.moveTo(mx - Math.cos(a) * unit * 0.42, my - Math.sin(a) * unit * 0.42); c.lineTo(mx + Math.cos(a) * unit * 0.42, my + Math.sin(a) * unit * 0.42); } c.stroke();
    for (const [x, y, s] of [[0.04, 0.72, 1.3], [0.235, 0.71, 1], [0.9, 0.79, 1.5], [0.97, 0.75, 1.2], [0.07, 0.88, 2], [0.86, 0.95, 2.2]]) tree(c, w * x, h * y, unit * s, mix(L[5], '#000000', 0.12), mix(L[5], L[4], 0.6), bare);
    // The water, climbing act by act.
    const wy = h * water[act];
    if (wy < h) {
      g = c.createLinearGradient(0, wy, 0, h);
      g.addColorStop(0, mix(L[6], L[1], 0.35)); g.addColorStop(1, mix(L[6], L[5], 0.45));
      c.globalAlpha = 0.86; c.fillStyle = g; c.beginPath(); c.moveTo(0, wy + h * 0.012); c.quadraticCurveTo(w * 0.25, wy - h * 0.012, w * 0.5, wy + h * 0.004); c.quadraticCurveTo(w * 0.8, wy + h * 0.016, w, wy - h * 0.004); c.lineTo(w, h); c.lineTo(0, h); c.fill();
      c.globalAlpha = 1;
    }
    cache.set(id, cv);
    return cv;
  }

  // Everything that moves: smoke, glints on the water, snow, lit windows.
  function weather(c, w, h, act, t, lit, still) {
    const L = lights[act], unit = Math.min(w * 0.075, h * 0.062), r = rng(99), time = still ? 0 : t;
    const wy = h * water[act];
    c.strokeStyle = mix(L[1], '#ffffff', 0.35); c.lineCap = 'round'; c.lineWidth = Math.max(1, unit * 0.04);
    for (let i = 0; i < 34; i++) {
      const y = wy + (h - wy) * r(), x = r() * w, l = unit * (0.3 + r()) * (0.5 + (y - wy) / h * 5), s = Math.sin(time * 0.0007 + i * 2.1);
      if (wy >= h) break;
      c.globalAlpha = 0.12 + 0.22 * (s + 1) / 2;
      c.beginPath(); c.moveTo(x + s * 5 - l, y + 3); c.lineTo(x + s * 5 + l, y + 3); c.stroke();
    }
    c.globalAlpha = 1;
    for (const id of lit) {
      const [px, py] = places[id], tower = id === 'tower';
      const x = w * px + (tower ? unit * 0.126 : unit * 0.1), y = h * py - unit * (tower ? 1.5 : 0.4);
      const glow = 0.8 + 0.2 * Math.sin(time * 0.002 + px * 40);
      c.fillStyle = L[7];
      c.globalAlpha = 0.14 * glow; c.beginPath(); c.arc(x, y, unit * 1.5, 0, 7); c.fill();
      c.globalAlpha = 0.24 * glow; c.beginPath(); c.arc(x, y, unit * 0.8, 0, 7); c.fill();
      c.globalAlpha = 1;
      if (!tower) { const s = unit * 0.24; c.fillRect(x - s / 2, y - s / 2, s, s * 1.1); c.fillStyle = mix(L[5], '#000000', 0.2); c.fillRect(x - 0.6, y - s / 2, 1.2, s * 1.1); c.fillRect(x - s / 2, y - 0.6, s, 1.2); }
    }
    if (act === 4) {
      c.fillStyle = '#eef0fb';
      for (let i = 0; i < 90; i++) {
        const sp = 0.012 + r() * 0.02, x = (r() * w + Math.sin(time * 0.0004 + i) * 18 + w) % w, y = (r() * h + time * sp) % h;
        c.globalAlpha = 0.35 + r() * 0.5; c.beginPath(); c.arc(x, y, 0.8 + r() * 1.6, 0, 7); c.fill();
      }
      c.globalAlpha = 1;
    }
  }

  const linen = '#ece2cd', linenDark = '#cdbfa3';

  // Paints a woven ribbon. `f` maps places and rows to the page; `upto` may be
  // a fraction so the newest row can grow into place.
  function cloth(c, f, rows, gap, upto, opts) {
    const o = opts || {}, n = rows[0].length, last = Math.min(rows.length - 1, upto), thick = o.thick || f.col * 0.26;
    const base = o.base === undefined ? f.y(f.rows) : o.base, top = f.y(0) - (o.lead || 0), left = f.x(0) - f.col * 0.62, right = f.x(n - 1) + f.col * 0.62;
    c.save();
    c.fillStyle = 'rgba(0,0,0,.28)'; c.fillRect(left + 7, top + 5, right - left, base - top);
    c.fillStyle = linen; c.fillRect(left, top, right - left, base - top);
    c.fillStyle = linenDark; c.fillRect(left, top, f.col * 0.07, base - top); c.fillRect(right - f.col * 0.07, top, f.col * 0.07, base - top);
    c.strokeStyle = 'rgba(120,98,66,.16)'; c.lineWidth = 1;
    c.beginPath();
    for (let y = top + 3; y < base; y += 4) { c.moveTo(left, y + 0.5); c.lineTo(right, y + 0.5); }
    c.stroke();
    if (f.ruled) { c.strokeStyle = 'rgba(120,98,66,.34)'; c.beginPath(); for (let k = 0; k <= f.rows; k++) { c.moveTo(left + f.col * 0.14, f.y(k)); c.lineTo(right - f.col * 0.14, f.y(k)); } c.stroke(); }
    c.beginPath(); c.rect(left, top, right - left, base - top); c.clip();
    if (gap >= 0) { // A run of open holes, where a thread would be.
      c.fillStyle = 'rgba(74,58,48,.55)';
      for (let y = top + 6; y < base - 3; y += 9) { c.beginPath(); c.ellipse(f.x(gap), y, thick * 0.14, 2.4, 0, 0, 7); c.fill(); }
      if (o.filled) { c.strokeStyle = Story.people[2].color; c.lineWidth = thick; c.lineCap = 'butt'; c.globalAlpha = o.filled; c.beginPath(); const end = o.edge || base; c.moveTo(f.x(gap), end - (end - top) * o.filled); c.lineTo(f.x(gap), end); c.stroke(); c.globalAlpha = 1; }
    }
    const strand = (b, k, part) => {
      const a = rows[k].indexOf(b), z = rows[k + 1].indexOf(b), x0 = f.x(a), x1 = f.x(z), y0 = f.y(k), y1 = f.y(k + 1);
      const col = Story.people[b].color;
      const trace = () => {
        c.beginPath(); c.moveTo(x0, y0 - 0.5);
        if (part >= 1) c.bezierCurveTo(x0, y0 + (y1 - y0) * 0.5, x1, y0 + (y1 - y0) * 0.5, x1, y1 + 0.5);
        else for (let s = 1; s <= 8; s++) { const u = part * s / 8, e = u * u * (3 - 2 * u); c.lineTo(x0 + (x1 - x0) * e, y0 + (y1 - y0) * u); }
      };
      if (a !== z) { trace(); c.lineWidth = thick + 4; c.strokeStyle = 'rgba(54,38,30,.38)'; c.stroke(); }
      trace(); c.lineWidth = thick; c.strokeStyle = col; c.stroke();
      c.lineWidth = thick * 0.22; c.strokeStyle = 'rgba(255,255,255,.24)'; c.translate(-thick * 0.22, 0); trace(); c.stroke(); c.translate(thick * 0.22, 0);
    };
    if (o.lead) rows[0].forEach((b, i) => { if (i === gap) return; c.fillStyle = Story.people[b].color; c.fillRect(f.x(i) - thick / 2, top, thick, o.lead + 1); });
    c.lineCap = 'butt';
    for (let k = 0; k < Math.ceil(last); k++) {
      const part = Math.min(1, last - k), order = rows[k].filter((b, i) => i !== gap);
      // Alternate which thread goes over, so it reads as weaving.
      order.sort((a, b) => ((rows[k].indexOf(a) - rows[k + 1].indexOf(a)) - (rows[k].indexOf(b) - rows[k + 1].indexOf(b))) * (k % 2 ? 1 : -1));
      for (const b of order) strand(b, k, part);
    }
    c.restore();
    return { left, right, top, base };
  }

  function bell(c, x, y, s, b, swing, ghost) {
    const p = Story.people[b];
    c.save(); c.translate(x, y - s * 0.52); c.rotate(swing || 0); c.globalAlpha = ghost ? 0.38 : 1;
    const shape = () => { c.beginPath(); c.moveTo(-s * 0.16, 0); c.bezierCurveTo(-s * 0.4, s * 0.06, -s * 0.3, s * 0.6, -s * 0.52, s * 0.84); c.lineTo(s * 0.52, s * 0.84); c.bezierCurveTo(s * 0.3, s * 0.6, s * 0.4, s * 0.06, s * 0.16, 0); c.closePath(); };
    c.fillStyle = '#3a2b26'; c.beginPath(); c.arc(0, s * 0.92, s * 0.13, 0, 7); c.fill();
    c.fillRect(-s * 0.07, -s * 0.12, s * 0.14, s * 0.16);
    shape(); c.fillStyle = p.color; c.fill();
    c.save(); shape(); c.clip();
    c.fillStyle = 'rgba(30,15,20,.26)'; c.beginPath(); c.ellipse(s * 0.5, s * 0.45, s * 0.36, s * 0.7, 0.1, 0, 7); c.fill();
    c.fillStyle = 'rgba(255,250,235,.32)'; c.beginPath(); c.ellipse(-s * 0.17, s * 0.32, s * 0.06, s * 0.26, 0.12, 0, 7); c.fill();
    c.fillStyle = 'rgba(30,15,20,.3)'; c.fillRect(-s, s * 0.66, s * 2, s * 0.045);
    c.restore();
    c.fillStyle = '#fffaf0'; c.font = '700 ' + Math.round(s * 0.4) + 'px "Alegreya Sans", "Gill Sans", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(p.name[0], 0, s * 0.44);
    c.restore();
  }

  window.Art = { valley, weather, cloth, bell, places, lights, mix, linen };
})();
