(function () {
  'use strict';
  const { people, acts, rings, finale, nudges } = Story;
  const $ = id => document.getElementById(id);
  const stage = $('stage'), pen = stage.getContext('2d'), view = $('view'), loom = $('loom');
  const byId = id => rings.find(r => r.id === id);
  const el = (tag, props, ...kids) => {
    const e = Object.assign(document.createElement(tag), props || {});
    e.append(...kids.filter(k => k != null));
    return e;
  };

  // --- What is remembered between visits ------------------------------------
  const KEY = 'ringing-down-1';
  const fresh = () => ({ act: 0, shown: -1, done: {}, laid: false, telling: 1, ended: false, ledger: '', evenings: 0, kept: [], opts: null, cur: null });
  let save = fresh();
  try { save = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { /* start fresh */ }
  save.opts = Object.assign({ light: false, marks: false, still: matchMedia('(prefers-reduced-motion: reduce)').matches, volume: 0.8 }, save.opts);
  const store = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) { /* play on without saving */ } };

  // --- State of the screen --------------------------------------------------
  let w = 0, h = 0, dpr = 1, scene = 'title', sceneAct = 0, lit = [];
  let R = null; // the ring being rung

  function resize() {
    w = innerWidth; h = innerHeight; dpr = Math.min(devicePixelRatio || 1, 2);
    stage.width = w * dpr; stage.height = h * dpr;
    if (R) place();
    if (scene === 'map') layoutPins();
  }
  addEventListener('resize', resize);
  new ResizeObserver(() => { if (R && R.f) place(); }).observe(loom);

  function show(name, node, act) {
    scene = name; sceneAct = act; lit = [];
    $('ring').hidden = name !== 'ring';
    view.hidden = name === 'ring';
    view.replaceChildren(...(node ? [node] : []));
    view.scrollTop = 0;
    if (name !== 'ring') R = null;
  }
  const button = (text, go, cls) => el('button', { textContent: text, className: cls || '', onclick: () => { Sound.start(); go(); } });
  const story = lines => lines.map(t => el('p', { className: 'story', textContent: t }));
  function sheet(name, act, parts) { const s = el('div', { className: 'screen end' }, el('div', { className: 'sheet' }, ...parts)); show(name, s, act); return s; }

  // --- Title and the book ---------------------------------------------------
  function title() {
    const begun = save.shown >= 0 || Object.keys(save.done).length > 0;
    const go = save.ended && save.telling === 1 ? [] : [button(begun ? 'Go on' : 'Go up the tower', resume, 'main')];
    const more = save.ended ? [
      button('Evenings', eveningsMenu, 'main'), button('The loom', loomMenu),
      button(save.telling === 2 ? 'Begin Edda’s telling again' : 'Edda’s notebook', secondTelling),
      button('Your ribbons', ribbons),
    ] : begun ? [button('Your ribbons', ribbons)] : [];
    const blurb = save.ended
      ? 'The valley is quiet. The bells are still yours to ring.'
      : 'Low Marren, the last autumn. You have come to count the bells.';
    show('title', el('div', { className: 'screen title' },
      el('h1', { textContent: 'Ringing Down' }),
      el('div', { className: 'sheet' }, ...story([blurb]), el('div', { className: 'row' }, ...go, ...more, button('Comforts', comforts)),
        save.ended ? null : el('small', { textContent: 'Five short chapters. Best with sound.' }))), save.ended ? 4 : save.act);
    Sound.weather(0.05);
  }

  function resume() {
    if (save.cur && byId(save.cur.id) && open(byId(save.cur.id))) return ring(byId(save.cur.id), save.cur.path);
    if (save.shown < save.act) return actPage();
    map();
  }

  function secondTelling() {
    // The same months, told by Edda. Every ring in a month is open from the start.
    save.telling = 2; save.act = 0; save.shown = -1; save.done2 = {}; save.laid2 = false; save.cur = null;
    store(); actPage();
  }
  const doneNow = () => save.telling === 2 ? (save.done2 = save.done2 || {}) : save.done;
  const laidNow = () => save.telling === 2 ? !!save.laid2 : save.laid;

  // --- Months and the valley -------------------------------------------------
  function actPage() {
    const act = acts[save.act];
    save.shown = save.act; store();
    sheet('act', save.act, [
      el('h2', { textContent: save.telling === 2 ? act.when + ', in Edda’s hand' : act.when }),
      ...story(save.telling === 2 ? act.note : act.text),
      el('div', { className: 'row' }, button('Go on', () => map(), 'main')),
    ]);
    Sound.weather([0.05, 0.05, 0.09, 0.16, 0.12][save.act]);
  }

  const complete = r => r.impossible ? laidNow() : !!doneNow()[r.id];
  function open(r) {
    if (r.act > save.act) return false;
    if (save.telling === 2) return true;
    return !r.after_ || complete(byId(r.after_));
  }
  const need = () => save.telling === 2 ? Math.min(2, acts[save.act].need) : acts[save.act].need;
  function ready() {
    const own = rings.filter(r => r.act === save.act), must = save.telling === 2 ? [] : acts[save.act].must || [];
    return own.filter(complete).length >= need() && must.every(id => complete(byId(id)));
  }

  function map() {
    const act = acts[save.act];
    if (save.telling === 1 && save.act === 0 && !complete(rings[0])) return ring(rings[0]);
    if (save.act === 4 && !complete(byId('everything'))) return ring(byId('everything'));
    const own = rings.filter(r => r.act === save.act), left = Math.max(0, need() - own.filter(complete).length), over = ready();
    const line = over ? 'You can go on when you’re ready.'
      : left > 0 ? (left === 1 ? 'One more ring' : left + ' more rings') + ' before the month turns.' : 'Somebody is still waiting for you.';
    const node = el('div', { className: 'screen map' },
      el('header', {}, el('div', { className: 'what' }, el('h2', { textContent: act.name }), el('p', { textContent: line })),
        el('div', { className: 'row' }, button('Menu', title, 'plain'))));
    // In the last months, what could not be rung before is still waiting.
    for (const r of own.filter(open)) {
      const done = complete(r);
      const b = button('', () => ring(r), 'pin' + (r.impossible && done ? ' waiting' : done ? ' done' : ''));
      b.append(r.title, el('small', { textContent: r.impossible && done ? 'Laid down, for now' : done ? 'Rung' : r.extra ? Art.places[r.at][2] + ', if you like' : Art.places[r.at][2] }));
      b.dataset.at = r.at; b.dataset.id = r.id;
      node.append(b);
    }
    if (over) node.append(el('div', { className: 'foot' }, button('Let the month turn', nextAct, 'main')));
    show('map', node, save.act);
    lit = own.filter(r => open(r) && !(complete(r) && !r.impossible)).map(r => r.at);
    layoutPins();
  }
  function layoutPins() {
    for (const b of view.querySelectorAll('.pin')) {
      const [x, y] = Art.places[b.dataset.at], half = b.offsetWidth / 2 + 6;
      b.style.left = Math.min(w - half, Math.max(half, x * w)) + 'px';
      b.style.top = y * h + 9 + 'px';
    }
    // On narrow screens, slide labels down until none overlap.
    const pins = [...view.querySelectorAll('.pin')].sort((a, b) => a.offsetTop - b.offsetTop), set = [];
    for (const p of pins) {
      const wide = p.offsetWidth / 2 + 4, x = parseFloat(p.style.left);
      let y = p.offsetTop;
      for (const q of set) if (Math.abs(x - q.x) < wide + q.wide && y < q.bottom && y + p.offsetHeight > q.top) y = q.bottom + 4;
      p.style.top = y + 'px';
      set.push({ x, wide, top: y, bottom: y + p.offsetHeight + 2 });
      set.sort((a, b) => a.top - b.top);
    }
  }
  function nextAct() { save.act++; save.cur = null; store(); actPage(); }

  // --- Ringing ----------------------------------------------------------------
  const dot = b => el('i', { style: 'background:' + people[b].color, textContent: people[b].name[0] });
  function wishText(q) {
    const n = b => people[b].name;
    switch (q.t) {
      case 'first': return [n(q.b) + ' first'];
      case 'last': return [n(q.b) + ' last'];
      case 'beside': return [n(q.a) + ' beside ' + n(q.b)];
      case 'before': return [n(q.a) + ' before ' + n(q.b)];
      default: return ['Ring: ', ...order(q.r)];
    }
  }
  const order = row => [el('span', { className: 'order', role: 'img', ariaLabel: row.filter(b => !(b === 2 && R.g.gap >= 0)).map(b => people[b].name).join(', ') },
    ...row.map(b => b === 2 && R.g.gap >= 0 ? el('i', { className: 'none' }) : dot(b)))];

  function ring(r, path) {
    show('ring', null, save.act);
    const g = Core.setup(r);
    R = { r, g, path: [], chosen: new Set(), shown: 0, struck: 0, swing: {}, asks: 0, undos: 0, tries: 0, tier: 0, phrase: null, looped: false, over: false, hinted: null, mode: r.mode || 'story' };
    if (path && path.every((c, i) => Core.refuse(g, path.slice(0, i), c, true) === null)) { R.path = path; R.shown = R.struck = path.length; }
    const alive = r.gap == null;
    $('ask').textContent = alive ? 'Ask Edda' : 'Remember';
    $('ask').hidden = R.mode === 'loom';
    $('again').hidden = !has('again');
    $('lay').hidden = true;
    $('pull').hidden = !has('pairs');
    $('pull').textContent = 'Ring';
    $('leave').textContent = R.mode === 'story' ? 'Back to the valley' : 'Back';
    $('leave').hidden = false;
    R.fresh = !R.path.length;
    for (const id of ['undo', 'ask']) $(id).disabled = false;
    $('ring-title').textContent = r.title;
    const intro = (r.say || []).slice();
    if (R.mode === 'story' && save.telling === 2) intro.splice(0, intro.length, [2, r.note, 'note']);
    speak(intro, r.teach);
    build(); place(); update();
    if (R.done) finishSoon();
  }
  const has = tool => R.mode !== 'story' || save.telling === 2 || rings.some(r => r.gives === tool && (r === R.r || complete(r)));

  function speak(lines, teach) {
    $('speech').replaceChildren(...lines.map(([who, text, kind]) => who == null
      ? el('p', { className: 'aside', textContent: text })
      : el('p', {}, el('b', { textContent: people[who].name + (kind === 'note' ? ', in the notebook' : '') + ': ', style: 'color:' + Art.mix(people[who].color, '#2b1f2a', 0.35) }), text)),
      ...(teach ? [el('p', { className: 'teach', textContent: teach })] : []));
    $('speech').scrollTop = 0;
  }
  const edda = text => [[2, text, R.g.gap >= 0 || R.mode !== 'story' ? 'note' : '']];

  const light = () => save.opts.light || !R.r.max;
  const refuse = (path, change) => Core.refuse(R.g, path, change, light());

  function build() {
    loom.replaceChildren();
    R.buttons = R.g.pairs.map(([a, b], i) => {
      const wide = b - a > 1, x = wide ? 'M3 5C22 5 26 23 45 23M3 23C22 23 26 5 45 5' : 'M4 4C4 14 24 14 24 24M24 4C24 14 4 14 4 24';
      const btn = el('button', { className: 'cross' + (wide ? ' wide' : ''), onclick: () => choose(i) });
      btn.innerHTML = '<svg viewBox="0 0 ' + (wide ? 48 : 28) + ' 28" aria-hidden="true"><path d="' + x + '"/></svg>';
      loom.append(btn);
      return btn;
    });
    if (R.g.gap >= 0) {
      R.space = el('button', { className: 'space', ariaLabel: 'Edda’s place', onclick: () => { R.touched = (R.touched || 0) + 1; speak([[null, nudges.gap[(R.touched - 1) % 3]]], R.r.teach); } });
      loom.append(R.space);
    }
  }

  // Where things sit on the page.
  function place() {
    const box = loom.getBoundingClientRect(), n = R.g.start.length;
    const col = Math.min(96, (box.width - 24) / (n + 0.5)), rows = Math.max(R.r.max && !save.opts.light ? R.r.max : 0, R.path.length + 1, 6);
    const size = Math.min(46, col * 0.72), under = size + 74, top = box.top + 44;
    const rh = Math.max(4, Math.min(48, (box.height - 44 - under) / rows)), x0 = box.left + box.width / 2 - col * (n - 1) / 2;
    R.f = { x: i => x0 + col * i, y: k => top + rh * k, col, rows, rh, size, ruled: !R.r.free, box, under };
    moveButtons();
  }
  function moveButtons() {
    const f = R.f, y = f.y(R.path.length) - f.box.top + f.size + 24;
    R.buttons.forEach((b, i) => { const [p, q] = R.g.pairs[i]; b.style.left = (f.x(p) + f.x(q)) / 2 - f.box.left + 'px'; b.style.top = y + 'px'; });
    if (R.space) { R.space.style.left = f.x(R.g.gap) - f.box.left + 'px'; R.space.style.top = y - f.size - 26 + 'px'; }
  }

  function update() {
    const { r, g } = R, now = Core.replay(g, R.path);
    R.rows = now.rows; R.done = now.done;
    if (R.path.length + 1 > R.f.rows) place(); else moveButtons();
    const names = now.row.filter((b, i) => i !== g.gap);
    const items = g.wishes.map((q, i) => el('li', { className: now.mask & (1 << i) ? 'met' : '' }, ...wishText(q)));
    const rule = text => el('li', { className: 'rule', textContent: text });
    if (r.count) items.push(el('li', { className: now.seen.size >= r.count ? 'met' : '', textContent: Math.min(now.seen.size, r.count) + ' of ' + r.count + ' rows' }));
    if (R.mode === 'loom') items.push(rule(now.seen.size + (now.seen.size === 1 ? ' row' : ' rows')));
    if (r.home) items.push(el('li', { className: now.done ? 'met' : '' }, 'Home: ', ...order(g.start)));
    if (r.end) items.push(el('li', { className: now.done ? 'met' : '' }, 'End: ', ...order(r.end)));
    if (r.once) items.push(rule('No row twice'));
    for (const [a, b] of r.apart || []) items.push(rule(people[a].name + ' and ' + people[b].name + ' apart'));
    if (!light()) { const left = r.max - R.path.length; items.push(rule(left + (left === 1 ? ' change' : ' changes') + ' of light')); }
    $('wishes').replaceChildren(...items.filter(i => !now.done || !i.classList.contains('rule')));
    $('undo').disabled = !R.path.length || R.done;
    $('again').disabled = !R.path.length || R.done;
    $('pull').disabled = !R.chosen.size || R.done;
    $('pull').classList.toggle('ready', R.chosen.size > 0);
    R.buttons.forEach((b, i) => {
      const [p, q] = g.pairs[i], who = [now.row[p], now.row[q]].map(x => people[x].name);
      b.disabled = R.done; b.hidden = R.done;
      b.classList.toggle('on', R.chosen.has(i));
      b.classList.toggle('hinted', !!R.hinted && R.hinted.includes(i));
      b.classList.toggle('closed', save.opts.marks && !R.done && !g.moves.some(m => m.includes(i) && !refuse(R.path, m)));
      b.ariaLabel = 'Cross ' + who.join(' and ') + (q - p > 1 ? ', over the empty place' : '') + '. Order now: ' + names.map(x => people[x].name).join(', ');
      b.ariaPressed = R.chosen.has(i);
    });
    if (r.impossible && (R.tries + R.undos > 2 || R.asks || R.path.length > 3)) $('lay').hidden = false;
    if (R.mode === 'story') { save.cur = { id: r.id, path: R.path }; store(); }
  }

  function choose(i) {
    if (!R || R.done) return;
    Sound.start();
    if (!has('pairs')) { R.chosen = new Set([i]); return pull(); }
    if (R.chosen.has(i)) R.chosen.delete(i);
    else { R.chosen.delete(i - 1); R.chosen.delete(i + 1); R.chosen.add(i); }
    update();
  }

  function pull() {
    if (!R || R.done || !R.chosen.size) return;
    Sound.start();
    const change = [...R.chosen].sort((a, b) => a - b), why = refuse(R.path, change);
    R.chosen.clear();
    if (why) return refused(why);
    R.path = R.path.concat([change]); R.looped = false; R.hinted = null; R.tier = 0;
    if (R.nudged || R.fresh) { speak([], R.r.teach); R.nudged = R.fresh = false; }
    update(); settle();
  }

  function refused(why) {
    R.tries++; R.nudged = true; R.shake = performance.now();
    Sound.knock();
    if (why === 'light') {
      const now = Core.replay(R.g, R.path), miss = R.g.wishes.findIndex((_, i) => !(now.mask & (1 << i)));
      const almost = miss < 0 && R.g.end ? 'You had everything they asked for. It was the road home that ran out.' : nudges.light;
      speak(edda(almost), R.r.teach);
    } else if (why === 'apart') {
      const [a, b] = R.r.apart[0];
      speak(R.mode === 'story' ? edda(nudges.apart) : [[null, people[a].name + ' and ' + people[b].name + ' would be side by side.']], R.r.teach);
    } else speak(edda(nudges[why]), R.r.teach);
    update();
  }

  function settle() {
    if (R.done) return finishSoon();
    if (!light() && R.path.length >= R.r.max) {
      const now = Core.replay(R.g, R.path);
      R.nudged = true;
      speak(edda(now.wished ? 'You had everything they asked for. It was the road home that ran out. Step back a little.' : nudges.light), R.r.teach);
    }
  }

  function undo() {
    if (!R || !R.path.length || R.done) return;
    R.path = R.path.slice(0, -1); R.shown = R.struck = R.path.length;
    R.undos++; R.chosen.clear(); R.hinted = null; R.looped = false;
    if (R.nudged) { speak([], R.r.teach); R.nudged = false; }
    update();
  }

  function sayAgain() {
    if (!R || R.done || !R.path.length || !has('again')) return;
    Sound.start();
    if (!R.looped) R.phrase = R.path;
    const out = Core.again(R.g, R.path, R.phrase, light());
    R.looped = true; R.chosen.clear(); R.hinted = null;
    if (out.path.length === R.path.length) return refused(out.stopped);
    R.path = out.path;
    update();
    if (out.stopped && !R.done) { R.nudged = true; speak(edda(out.stopped === 'early' ? 'We rang as far as we could. The next change would take us home too soon.' : nudges[out.stopped]), R.r.teach); }
    else settle();
  }

  function ask() {
    if (!R || R.done) return;
    R.asks++; R.nudged = true;
    if (R.r.impossible) { speak(edda(R.r.hint), R.r.teach); return update(); }
    if (R.tier++ === 0 && R.r.hint) return speak(edda(R.r.hint), R.r.teach);
    const limit = light() ? Math.max(R.r.max || 14, R.path.length + 12) : R.r.max, tip = Core.hint(R.r, R.path, limit);
    if (!tip) return speak(edda('Step back to the start and we’ll try it together.'), R.r.teach);
    if (tip.back) {
      speak(edda('This way is closed. Step back ' + (tip.back === 1 ? 'one row' : tip.back + ' rows') + ', and ask me again.'), R.r.teach);
    } else {
      R.hinted = tip.change;
      const row = Core.replay(R.g, R.path).row, pairs = tip.change.map(i => R.g.pairs[i].map(p => people[row[p]].name).join(' and '));
      speak(edda('Cross ' + pairs.join(', and ') + '.'), R.r.teach);
    }
    update();
  }

  function finishSoon() { const mine = R; mine.waiting = true; $('leave').hidden = true; }

  function finish() {
    const mine = R, { r } = mine;
    mine.over = true;
    if (r.finale) return theThirdRope();
    // Hear the whole ribbon once more, from the top.
    setTimeout(() => { if (R === mine) { mine.shown = 0; mine.struck = 0; mine.playing = true; } }, 700);
    const lines = (r.after || []).slice(), stats = { len: mine.path.length, asks: mine.asks, undos: mine.undos };
    const more = r.react && r.react(stats);
    if (more) lines.push(...more);
    let next = map, label = 'Keep the ribbon';
    if (mine.mode === 'story') {
      const before = doneNow()[r.id];
      doneNow()[r.id] = { path: mine.path };
      if (!save.done[r.id] || save.telling === 1) save.done[r.id] = { path: mine.path };
      save.cur = null;
      if (save.telling === 2 || before) lines.push([null, tally(mine)]);
      if (r.gives === 'again') lines.push([null, 'You can say “again” from now on.']);
    } else {
      save.evenings++;
      lines.push([null, tally(mine)]);
      next = () => evening(r.vows); label = 'Another evening';
    }
    store();
    speak(lines);
    $('pull').hidden = true; $('ask').hidden = true; $('again').hidden = true; $('undo').disabled = true;
    const go = button(label, () => { go.remove(); next(); }, 'main');
    go.id = 'go'; $('controls').append(go); go.focus({ preventScroll: true });
    if (mine.mode === 'evening') { $('leave').hidden = false; }
  }
  function tally(m) {
    const best = m.r.free ? null : m.r.par || (Core.solve(m.r, [], m.r.max) || m.path).length, n = m.path.length;
    if (!best) return n + ' changes, and every one of them yours.';
    return n <= best ? 'Rung in ' + n + '. It can’t be done in fewer.' : 'Rung in ' + n + '. It can be done in ' + best + '.';
  }

  function layDown() {
    if (!R || !R.r.impossible) return;
    speak(R.r.lay);
    if (save.telling === 2) save.laid2 = true; else save.laid = true;
    save.cur = null; store();
    for (const id of ['lay', 'pull', 'again', 'ask', 'undo']) $(id).hidden = true;
    R.buttons.forEach(b => { b.disabled = true; });
    R.over = true;
    const go = button('Back to the valley', () => { go.remove(); map(); }, 'main');
    go.id = 'go'; $('controls').append(go); go.focus({ preventScroll: true });
  }

  // --- The end ------------------------------------------------------------------
  function theThirdRope() {
    const mine = R;
    save.done.everything = { path: mine.path }; doneNow().everything = { path: mine.path }; store();
    speak([], '');
    $('speech').replaceChildren(...finale.before.map(t => el('p', { textContent: t })));
    $('wishes').replaceChildren();
    for (const id of ['undo', 'ask', 'again', 'pull', 'leave']) $(id).hidden = true;
    R.buttons.forEach(b => { b.hidden = true; });
    if (R.space) R.space.hidden = true;
    mine.rounds = performance.now() + 1600; mine.round = 0;
    setTimeout(() => {
      if (R !== mine) return;
      const f = mine.f, rope = button(finale.prompt, () => {
        rope.remove();
        mine.taken = performance.now(); mine.rounds = mine.taken + 2600; mine.round = 0;
        Sound.bell(2, 0, { level: 1.5 }); mine.swing[2] = mine.taken;
        setTimeout(() => {
          if (R !== mine) return;
          $('speech').replaceChildren(...finale.after.map(t => el('p', { textContent: t })));
          const go = button('Let them ring', () => { go.remove(); ledger(); }, 'main');
          go.id = 'go'; $('controls').append(go);
        }, 5200);
      }, 'main rope');
      rope.id = 'rope';
      rope.style.left = f.x(2) - f.box.left + 'px'; rope.style.top = f.y(mine.path.length) - f.box.top + f.size + 26 + 'px';
      loom.append(rope); rope.focus({ preventScroll: true });
    }, 3600);
  }

  function ledger() {
    sheet('ledger', 4, [...story([finale.ledger]), el('div', { className: 'row' }, ...finale.choices.map(c => button(c.label, () => {
      save.ledger = c.id; store();
      sheet('ledger', 4, [...story(c.text), el('div', { className: 'row' }, button('Go on', () => {
        sheet('ledger', 4, [...story([finale.last]), el('div', { className: 'row' }, button('What you rang', () => {
          save.ended = true; save.telling = 1; save.act = 4; save.shown = 4; save.cur = null; store();
          ribbons(true);
        }, 'main'))]);
      }, 'main'))]);
    }, 'main')))]);
  }

  function ribbons(ending) {
    const all = rings.filter(r => save.done[r.id]).map(r => ({ title: r.title, ring: r, path: save.done[r.id].path }))
      .concat(save.kept.map((k, i) => ({ title: 'From the loom, ' + (i + 1), ring: k.ring, path: k.path })));
    const grid = el('div', { className: 'ribbons' });
    const node = el('div', { className: 'screen book' }, el('h2', { textContent: ending === true ? 'What you rang' : 'Your ribbons' }), grid,
      el('div', { className: 'row' }, button(ending === true ? 'The bells are still yours' : 'Back', title, 'main')));
    if (!all.length) grid.replaceWith(el('div', { className: 'sheet' }, ...story(['Every ring you finish is kept here.'])));
    show('book', node, save.ended ? 4 : save.act);
    for (const a of all) {
      const c = el('canvas'), g = Core.setup(a.ring), rows = Core.replay(g, a.path).rows, n = rows[0].length;
      grid.append(el('figure', {}, c, el('figcaption', { textContent: a.title })));
      const W = c.clientWidth, H = 190, x = c.getContext('2d');
      c.width = W * 2; c.height = H * 2; x.scale(2, 2);
      const col = Math.min(23, W / (n + 1.2)), rh = Math.min(22, (H - 14) / a.path.length), x0 = W / 2 - col * (n - 1) / 2, y0 = 7;
      Art.cloth(x, { x: i => x0 + col * i, y: k => y0 + rh * k, col, rows: a.path.length }, rows, g.gap, a.path.length,
        { lead: 5, base: Math.min(H, y0 + rh * a.path.length + 5), thick: 6, filled: a.ring.finale ? 0.3 : 0 });
    }
  }

  // --- After the end ---------------------------------------------------------------
  const vowList = [
    ['short', 'Short light', 'Only as many changes as it needs.'],
    ['more', 'Three wishes', 'One more thing to fit in.'],
    ['apart', 'A quarrel', 'Two bells that won’t stand together.'],
    ['gap', 'The empty place', 'Edda’s rope stays where it is.'],
  ];
  function vows(list, given) {
    return el('div', { className: 'vows' }, ...list.map(([id, name, about]) => el('label', {},
      el('input', { type: 'checkbox', id: 'vow-' + id, checked: !!(given || {})[id] }), el('span', {}, name, el('small', { textContent: about })))));
  }
  const chosen = list => Object.fromEntries(list.map(([id]) => [id, $('vow-' + id).checked]));

  function eveningsMenu() {
    sheet('book', 4, [el('h2', { textContent: 'Evenings' }),
      el('p', { textContent: 'New rings, as many as you like. Make them harder in whatever way you enjoy.' + (save.evenings ? ' You have rung ' + save.evenings + '.' : '') }),
      vows(vowList, save.vows), el('div', { className: 'row' }, button('Ring', () => { save.vows = chosen(vowList); store(); evening(save.vows); }, 'main'), button('Back', title))]);
  }
  function evening(v) {
    const r = Core.evening(v, Math.random);
    r.vows = v; r.mode = 'evening'; r.title = 'An evening'; r.teach = 'Give them what they ask for, then come home.'; r.after = [[null, 'Somewhere, a window opens.']];
    ring(r);
  }

  const looms = [['three', 'Three bells', 'Six rows.'], ['four', 'Four bells', 'Twenty-four rows.'], ['gap', 'Four and an empty place', 'Twenty-four rows.'], ['five', 'Five bells', 'A hundred and twenty rows.']];
  function loomMenu() {
    sheet('book', 4, [el('h2', { textContent: 'The loom' }), el('p', { textContent: 'Ring whatever you like, never the same row twice, and keep what you weave.' }),
      el('div', { className: 'row' }, ...looms.map(([id, name]) => button(name, () => {
        const bells = { three: [0, 1, 2], four: [0, 1, 2, 4], gap: [0, 1, 2, 3, 4], five: [0, 1, 2, 3, 4] }[id];
        ring({ bells, gap: id === 'gap' ? 2 : null, open: true, once: true, free: true, mode: 'loom', title: name, wishes: [], teach: looms.find(l => l[0] === id)[2] + ' How many can you find?' });
        const keep = button('Keep it', () => {
          if (!R || !R.path.length) return;
          save.kept.push({ ring: { bells, gap: R.r.gap, open: true, once: true }, path: R.path });
          save.kept = save.kept.slice(-24); store(); keep.remove(); ribbons();
        });
        keep.id = 'go'; $('controls').append(keep);
      })), button('Back', title))]);
  }

  // --- Comforts ------------------------------------------------------------------------
  function comforts() {
    $('opt-light').checked = save.opts.light; $('opt-marks').checked = save.opts.marks;
    $('opt-still').checked = save.opts.still; $('opt-volume').value = save.opts.volume;
    $('comforts').showModal();
  }
  for (const id of ['light', 'marks', 'still']) $('opt-' + id).onchange = e => { save.opts[id] = e.target.checked; store(); if (R) { place(); update(); } };
  $('opt-volume').oninput = e => { save.opts.volume = +e.target.value; Sound.setVolume(save.opts.volume); store(); };
  $('comforts-close').onclick = () => $('comforts').close();
  $('ring-comforts').onclick = comforts;

  const clearGo = () => { const g = $('go'); if (g) g.remove(); for (const id of ['undo', 'pull', 'ask']) $(id).hidden = false; };
  const enter = ring;
  ring = function (r, path) { clearGo(); enter(r, path); };
  $('undo').onclick = undo; $('ask').onclick = ask; $('again').onclick = sayAgain; $('pull').onclick = pull; $('lay').onclick = layDown;
  $('leave').onclick = () => {
    const mode = R.mode;
    if (mode === 'evening') return eveningsMenu();
    if (mode === 'loom') return loomMenu();
    if (save.act === 0 && !complete(rings[0]) || R.r.finale) return title();
    save.cur = null; store(); map();
  };
  addEventListener('keydown', e => {
    if (!R || $('comforts').open || e.metaKey || e.ctrlKey || e.altKey || R.over) return;
    const k = e.key.toLowerCase(), n = +k;
    if (n >= 1 && n <= R.g.pairs.length) choose(n - 1);
    else if ((k === 'enter' || k === ' ') && R.chosen.size) { e.preventDefault(); pull(); }
    else if (k === 'z' || k === 'backspace') undo();
    else if (k === 'a') sayAgain();
    else if (k === 'h') ask();
  });

  // --- Drawing, every frame ----------------------------------------------------------------
  function strike(row, quick) {
    const step = quick ? 0.08 : 0.14, t = performance.now();
    Sound.row(row, R.taken ? -1 : R.g.gap, { step, muffled: !!R.r.muffled });
    row.forEach((b, i) => { R.swing[b] = t + i * step * 1000; });
  }

  let before = performance.now();
  function frame(t) {
    const dt = Math.min(60, t - before); before = t;
    pen.setTransform(dpr, 0, 0, dpr, 0, 0);
    pen.drawImage(Art.valley(w, h, sceneAct, dpr), 0, 0, w, h);
    Art.weather(pen, w, h, sceneAct, t, lit, save.opts.still);
    if (R && R.f) drawRing(t, dt);
    requestAnimationFrame(frame);
  }

  function drawRing(t, dt) {
    const f = R.f, n = R.path.length, gap = R.g.gap;
    pen.fillStyle = 'rgba(38,26,40,.66)'; pen.fillRect(0, 0, w, h);
    const behind = n - R.shown;
    if (behind > 0) {
      const from = Math.floor(R.shown + 1e-6);
      if (R.struck === from) { strike(R.rows[from + 1], behind > 1 || R.playing); R.struck = from + 1; }
      R.shown = Math.min(from + 1, R.shown + dt / (R.playing ? 460 : behind > 1 ? 380 : 260));
    } else {
      R.playing = false;
      if (R.waiting && !R.over && R.done) { R.waitFrom = R.waitFrom || t; if (t - R.waitFrom > 750) finish(); if (!R) return; }
    }
    // After the last row they keep ringing rounds, with or without the third.
    if (R.rounds && t > R.rounds && R.round < 40) { strike(R.g.start, false); R.round++; R.rounds = t + 1500; }

    const filled = R.taken ? Math.min(1, (t - R.taken) / 9000) : 0;
    // The beam the cloth hangs from.
    const l = f.x(0) - f.col * 0.85, r = f.x(R.g.start.length - 1) + f.col * 0.85, top = f.y(0) - 18;
    Art.cloth(pen, f, R.rows, gap, R.shown, { lead: 16, thick: Math.min(f.col * 0.2, f.rh * 0.9, 13), base: f.y(f.rows) + f.under * 0.55, filled, edge: f.y(R.shown) + 4 });
    pen.fillStyle = '#5b3f33'; pen.fillRect(l, top - 10, r - l, 13);
    pen.fillStyle = '#80594a'; pen.fillRect(l, top - 10, r - l, 4);

    const k = Math.min(Math.floor(R.shown), n), part = R.shown - k, ease = part * part * (3 - 2 * part);
    const rowA = R.rows[k], rowB = R.rows[Math.min(k + 1, n)], y = f.y(R.shown) + f.size * 0.56;
    // What the finishing row should look like.
    if (R.g.end && !R.done && f.rh * (f.rows - R.shown) > f.under * 0.8 && !light()) {
      R.g.end.forEach((b, i) => { if (i !== gap) Art.bell(pen, f.x(i), f.y(f.rows) + f.size * 0.3, f.size * 0.52, b, 0, true); });
    }
    const shake = R.shake && t - R.shake < 260 ? Math.sin((t - R.shake) / 18) * 4 * (1 - (t - R.shake) / 260) : 0;
    rowA.forEach((b, i) => {
      if (i === gap && !R.taken) {
        pen.strokeStyle = 'rgba(74,58,48,.75)'; pen.lineWidth = 2; pen.setLineDash([3, 5]);
        pen.beginPath(); pen.ellipse(f.x(i), y + 2, f.size * 0.34, f.size * 0.42, 0, 0, 7); pen.stroke(); pen.setLineDash([]);
        return;
      }
      let x = f.x(i) + (f.x(rowB.indexOf(b)) - f.x(i)) * ease;
      if (part === 0) for (const c of R.chosen) { const [p, q] = R.g.pairs[c]; if (i === p) x += 7; if (i === q) x -= 7; }
      const since = (t - (R.swing[b] || -9999)) / 1000;
      const swing = save.opts.still || since < 0 || since > 2 ? 0 : Math.sin(since * 9) * 0.42 * Math.exp(-since * 2.6);
      Art.bell(pen, x + shake, y, f.size, b, swing);
      pen.fillStyle = '#2b1f2a'; pen.font = '700 14px "Alegreya Sans", "Gill Sans", sans-serif'; pen.textAlign = 'center'; pen.textBaseline = 'top';
      pen.fillText(people[b].name, x + shake, y + f.size * 0.56);
    });
  }

  // For the automated play-through.
  window.Game = { look: () => ({ scene, act: save.act, telling: save.telling, ring: R && R.r, path: R && R.path, done: R && R.done, over: R && R.over, busy: !!R && R.shown < R.path.length, save }) };

  Sound.setVolume(save.opts.volume);
  resize(); title(); requestAnimationFrame(frame);
  if (document.fonts) document.fonts.ready.then(resize);
})();
