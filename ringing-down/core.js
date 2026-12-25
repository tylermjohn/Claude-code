// Rules of the game, with no drawing or sound, so they can be tested in Node.
//
// A row is the order the bells sound in: row[place] = bell. Bells are numbered
// from 0. Between rows, neighbouring bells may cross. If `gap` is a place
// number, that place belongs to a silent bell: it never moves, and the bells
// on either side of it can reach across it and cross each other.
(function (root) {
  'use strict';

  function crossings(size, gap) {
    const places = [];
    for (let i = 0; i < size; i++) if (i !== gap) places.push(i);
    return places.slice(1).map((p, i) => [places[i], p]);
  }

  // Every change: a non-empty set of crossings that share no bell.
  function changes(size, gap) {
    const pairs = crossings(size, gap), out = [];
    for (let bits = 1; bits < 1 << pairs.length; bits++) {
      if (bits & (bits << 1)) continue;
      out.push(pairs.map((_, i) => i).filter(i => bits & (1 << i)));
    }
    return out;
  }

  function apply(row, change, pairs) {
    const next = row.slice();
    for (const c of change) {
      const [a, b] = pairs[c];
      next[a] = row[b];
      next[b] = row[a];
    }
    return next;
  }

  function holds(row, w) {
    switch (w.t) {
      case 'first': return row[0] === w.b;
      case 'last': return row[row.length - 1] === w.b;
      case 'beside': return Math.abs(row.indexOf(w.a) - row.indexOf(w.b)) === 1;
      case 'before': return row.indexOf(w.a) < row.indexOf(w.b);
      case 'row': return row.every((b, i) => b === w.r[i]);
      default: throw new Error('unknown wish ' + w.t);
    }
  }

  const key = row => row.join('');

  // A ring is one puzzle: { bells, gap, wishes, apart, home, end, once, max, count }
  // `home` asks for the starting row at the end; `end` asks for some other row.
  function setup(ring) {
    const start = ring.bells.slice();
    const gap = ring.gap == null ? -1 : ring.gap;
    return {
      ring, start, gap,
      end: ring.home ? start : ring.end || null,
      pairs: crossings(start.length, gap),
      moves: changes(start.length, gap),
      wishes: ring.wishes || [],
      full: (1 << (ring.wishes || []).length) - 1,
      count: ring.count || 0,
    };
  }

  function wishMask(g, row, mask) {
    g.wishes.forEach((w, i) => { if (holds(row, w)) mask |= 1 << i; });
    return mask;
  }

  function broken(g, row) {
    return (g.ring.apart || []).some(([a, b]) => holds(row, { t: 'beside', a, b }));
  }

  // Replays a list of changes and reports where things stand.
  function replay(g, path) {
    let row = g.start, mask = g.end ? 0 : wishMask(g, row, 0);
    const rows = [row], seen = new Set([key(row)]), masks = [mask];
    for (const change of path) {
      row = apply(row, change, g.pairs);
      mask = wishMask(g, row, mask);
      rows.push(row);
      masks.push(mask);
      seen.add(key(row));
    }
    const atEnd = path.length > 0 && !!g.end && key(row) === key(g.end);
    const wished = mask === g.full && seen.size >= g.count;
    return { row, rows, mask, masks, seen, atEnd, wished, done: !g.ring.open && path.length > 0 && wished && (!g.end || atEnd) };
  }

  // Why a change can't be rung now, or null if it can.
  function refuse(g, path, change, noLimit) {
    if (!noLimit && g.ring.max && path.length >= g.ring.max) return 'light';
    const next = replay(g, path.concat([change]));
    if (broken(g, next.row)) return 'apart';
    if (g.ring.once && !next.done && replay(g, path).seen.has(key(next.row))) {
      return next.atEnd ? 'early' : 'twice';
    }
    return null;
  }

  // Fewest changes to finish from each (row, wishes met), ignoring the
  // no-repeats rule. Never overestimates, so it can guide the exact search.
  function distances(g) {
    if (g.dist) return g.dist;
    const states = new Map(), edges = new Map(), queue = [];
    const id = (row, mask) => key(row) + '|' + mask;
    const add = (row, mask) => {
      const k = id(row, mask);
      if (!states.has(k)) { states.set(k, { row, mask }); edges.set(k, []); queue.push(k); }
      return k;
    };
    for (let m = 0; m <= g.full; m++) add(g.start, m);
    for (let i = 0; i < queue.length; i++) {
      const s = states.get(queue[i]);
      for (const mv of g.moves) {
        const row = apply(s.row, mv, g.pairs);
        if (broken(g, row)) continue;
        edges.get(add(row, wishMask(g, row, s.mask))).push(queue[i]);
      }
    }
    const dist = new Map(), next = [];
    for (const [k, s] of states) {
      if (s.mask === g.full && (!g.end || key(s.row) === key(g.end))) { dist.set(k, 0); next.push(k); }
    }
    for (let i = 0; i < next.length; i++) {
      for (const p of edges.get(next[i])) if (!dist.has(p)) { dist.set(p, dist.get(next[i]) + 1); next.push(p); }
    }
    g.dist = dist;
    return dist;
  }

  // Finds the shortest way to finish from `path`, or null.
  // `gaveUp` is set on the result object when the search budget ran out.
  function solve(ring, path, limit, budget) {
    const g = ring.pairs ? ring : setup(ring);
    path = path || [];
    limit = limit || g.ring.max || 14;
    const now = replay(g, path), dist = distances(g);
    let left = budget || 400000;
    const seen = new Set(now.seen), line = [];
    if (now.done) return [];

    // When every row must be rung, an unrung row needs a way in and a way out.
    const every = new Map();
    if (g.count) for (const k of dist.keys()) {
      const row = [...k.split('|')[0]].map(Number);
      every.set(key(row), g.moves.map(mv => key(apply(row, mv, g.pairs))));
    }
    const whole = g.count > 0 && g.count === every.size;
    function strands(at) {
      for (const [k, next] of every) {
        if (seen.has(k) || k === at) continue;
        if (next.filter(n => !seen.has(n) || n === at || n === key(g.end || [])).length < 2) return true;
      }
      return false;
    }

    function step(row, mask, depth) {
      if (left-- <= 0) return false;
      const options = [];
      for (const mv of g.moves) {
        const r = apply(row, mv, g.pairs), k = key(r);
        if (broken(g, r)) continue;
        const m = wishMask(g, r, mask), size = seen.size + (seen.has(k) ? 0 : 1);
        const done = m === g.full && size >= g.count && (!g.end || k === key(g.end));
        if (done) { line.push(mv); return true; }
        if (g.ring.once && seen.has(k)) continue;
        const d = dist.get(k + '|' + m);
        if (d === undefined || Math.max(d, g.count - size) > depth - 1) continue;
        // When every row must be rung, visit the most hemmed-in rows first.
        const exits = g.count ? g.moves.filter(x => !seen.has(key(apply(r, x, g.pairs)))).length : d;
        options.push([exits, mv, r, m, k]);
      }
      options.sort((a, b) => a[0] - b[0]);
      for (const [, mv, r, m, k] of options) {
        const fresh = !seen.has(k);
        seen.add(k); line.push(mv);
        if (!(whole && strands(k)) && step(r, m, depth - 1)) return true;
        line.pop(); if (fresh) seen.delete(k);
      }
      return false;
    }

    const first = Math.max(1, dist.get(key(now.row) + '|' + now.mask) || 1, g.count - seen.size);
    for (let depth = first; depth <= limit - path.length; depth++) {
      line.length = 0;
      if (step(now.row, now.mask, depth)) return line;
      if (left <= 0) return null;
    }
    return null;
  }

  // The next change to try, or how many rows to step back if this way is closed.
  function hint(ring, path, limit) {
    const g = setup(ring), way = ring.way || [];
    const same = (a, b) => a && b && a.join() === b.join();
    for (let back = 0; back <= path.length; back++) {
      // Follow the taught way while the player is on it.
      const kept = path.slice(0, path.length - back);
      if (way.length > kept.length && kept.every((c, i) => same(c, way[i]))) return { back, change: way[kept.length] };
      const line = solve(g, path.slice(0, path.length - back), limit, 60000);
      if (line) return { back, change: line[0] };
    }
    return null;
  }

  // "Again": everything rung so far, or the same phrase if it was just repeated.
  function again(g, path, phrase, noLimit) {
    const out = path.slice();
    let stopped = null;
    for (const change of phrase) {
      stopped = refuse(g, out, change, noLimit);
      if (stopped) break;
      out.push(change);
      if (replay(g, out).done) break;
    }
    return { path: out, stopped };
  }

  // A fresh, always solvable ring for the endless book of evenings.
  function evening(vows, random) {
    const pick = list => list[Math.floor(random() * list.length)];
    for (let tries = 0; tries < 400; tries++) {
      const ring = { bells: [0, 1, 2, 3, 4], home: true, once: true, wishes: [] };
      if (vows.gap) ring.gap = 2;
      const living = vows.gap ? [0, 1, 3, 4] : [0, 1, 2, 3, 4];
      if (vows.apart) {
        const a = pick(living), b = pick(living.filter(x => Math.abs(x - a) > 1));
        if (b === undefined) continue;
        ring.apart = [[a, b]];
      }
      while (ring.wishes.length < (vows.more ? 3 : 2)) {
        const b = pick(living), c = pick(living.filter(x => x !== b));
        const w = pick([{ t: 'first', b }, { t: 'last', b }, { t: 'beside', a: b, b: c }, { t: 'before', a: b, b: c }]);
        const same = ring.wishes.some(o => JSON.stringify(o) === JSON.stringify(w));
        if (!same && !holds(ring.bells, w)) ring.wishes.push(w);
      }
      const line = solve(ring, [], 12, 40000);
      if (!line || line.length < (vows.more ? 6 : 5)) continue;
      ring.par = line.length;
      ring.max = line.length + (vows.short ? 0 : 3);
      return ring;
    }
    return { bells: [0, 1, 2, 3, 4], home: true, once: true, wishes: [{ t: 'last', b: 0 }], par: 8, max: 11 };
  }

  const api = { crossings, changes, apply, holds, setup, replay, refuse, solve, hint, again, evening, broken, key };
  if (typeof module !== 'undefined') module.exports = api;
  else root.Core = api;
})(typeof window !== 'undefined' ? window : globalThis);
