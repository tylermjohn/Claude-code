// Run with: node test/rules.test.js
const assert = require('assert');
const Core = require('../core.js');
const Story = require('../story.js');

const seen = new Set();
for (const ring of Story.rings) {
  assert(!seen.has(ring.id), 'duplicate id ' + ring.id);
  assert(!ring.after_ || seen.has(ring.after_), ring.id + ' waits for a ring that comes later');
  seen.add(ring.id);
  const g = Core.setup(ring);
  let line = Core.solve(ring, [], ring.max, 3e6);
  if (ring.impossible) {
    // Proof, not a timeout: no reachable state satisfies the wish.
    assert.strictEqual(line, null);
    Core.solve(g, [], 14);
    assert(!g.dist.has('01234|0'), 'the start must have no route to a finish, of any length');
    console.log(ring.id.padEnd(12), 'cannot be rung, as intended');
    continue;
  }
  assert(line, ring.id + ' has no solution');
  assert(line.length <= ring.max, ring.id + ' does not fit its light');
  const best = line.length;
  for (const way of [line, ring.way].filter(Boolean)) {
    const path = [];
    for (const c of way) { assert.strictEqual(Core.refuse(g, path, c), null, ring.id); path.push(c); }
    assert(Core.replay(g, path).done, ring.id + ' way does not finish');
  }
  // Following hints from a random muddle always reaches the end.
  for (let n = 0; n < 12; n++) {
    let path = [];
    for (let i = 0; i < n; i++) {
      const open = g.moves.filter(m => !Core.refuse(g, path, m));
      if (!open.length || Core.replay(g, path).done) break;
      path.push(open[(i * 7 + n) % open.length]);
    }
    for (let steps = 0; !Core.replay(g, path).done; steps++) {
      const h = Core.hint(ring, path, ring.max);
      assert(h && steps < 40, ring.id + ' hints get lost');
      path = path.slice(0, path.length - h.back).concat([h.change]);
    }
  }
  console.log(ring.id.padEnd(12), 'shortest', String(best).padStart(2), ' light', ring.max);
}

for (const act of Story.acts.keys()) {
  const own = Story.rings.filter(r => r.act === act);
  assert(own.length >= Story.acts[act].need);
}

let n = 0;
const random = () => { n = (n * 1103515245 + 12345) % 2147483648; return n / 2147483648; };
for (let i = 0; i < 300; i++) {
  const e = Core.evening({ gap: i & 1, apart: i & 2, more: i & 4, short: i & 8 }, random);
  const line = Core.solve(e, [], e.max);
  assert(line && line.length <= e.max, 'evening without a solution');
}
console.log('300 random evenings, all solvable');

const g = Core.setup({ bells: [0, 1, 2, 3, 4], gap: 2, home: true, once: true, count: 24 });
const half = [[0, 2], [1]];
assert.strictEqual(Core.again(g, half, half).path.length, 4);
assert.strictEqual(Core.again(g, half.concat(half, half), half).stopped, 'early');
console.log('ok');
