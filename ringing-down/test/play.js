// Plays the whole game in a real browser by clicking its buttons.
// Run with: node test/play.js [folder for screenshots, or -] [phone] [second]
// `second` plays Edda's telling, which starts from a finished game.
const { chromium } = require('playwright');
const path = require('path');
const Core = require('../core.js');
const args = process.argv.slice(2), shots = args[0] !== '-' && args[0], phone = args.includes('phone'), second = args.includes('second');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: phone ? { width: 390, height: 760 } : { width: 1200, height: 760 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/ERR_|Failed to load/.test(m.text())) errors.push(m.text()); });
  await page.route(/fonts\.g/, r => r.abort());
  await page.goto('file://' + path.resolve(__dirname, '../index.html'));
  if (second) { // Plant a finished game once. Doing it on every load can overwrite the real save.
    await page.evaluate(() => localStorage.setItem('ringing-down-1', JSON.stringify({ ended: true, act: 4, shown: 4, done: { count: { path: [[0]] } } })));
    await page.reload();
  }
  let n = 0;
  const shot = async name => { if (shots) await page.screenshot({ path: `${shots}/${String(++n).padStart(2, '0')}-${name}.png` }); };
  const look = () => page.evaluate(() => { const g = Game.look(); return { ...g, save: undefined }; });
  const press = text => page.getByRole('button', { name: text, exact: true }).click();
  const idle = () => page.waitForFunction(() => !Game.look().busy);
  const fits = async where => {
    const bad = await page.evaluate(() => [...document.querySelectorAll('button')].filter(b => {
      if (b.closest('#view') && !b.classList.contains('pin')) return false;
      const r = b.getBoundingClientRect();
      return r.width && !b.closest('dialog') && (r.left < -1 || r.right > innerWidth + 1 || r.top < -1 || r.bottom > innerHeight + 1);
    }).map(b => b.textContent || b.className));
    if (bad.length) errors.push(where + ': off screen: ' + bad.join(', '));
    const hit = await page.evaluate(() => {
      const pins = [...document.querySelectorAll('.pin')].map(p => [p.dataset.id, p.getBoundingClientRect()]), out = [];
      pins.forEach(([a, p], i) => pins.slice(i + 1).forEach(([b, q]) => { if (p.left < q.right && q.left < p.right && p.top < q.bottom && q.top < p.bottom) out.push(a + '/' + b); }));
      return out;
    });
    if (hit.length) errors.push(where + ': pins overlap: ' + hit.join(', '));
  };

  async function change(c) {
    const before = (await look()).path.length;
    for (const i of c) await page.locator('.cross').nth(i).click();
    if (await page.locator('#pull').isVisible()) await page.locator('#pull').click();
    await page.waitForFunction(k => Game.look().path.length > k, before);
  }
  async function play() {
    const { ring } = await look();
    await fits(ring.id);
    await shot(ring.id);
    if (ring.id === 'true') { // A repeated row is refused and costs nothing.
      await change([0]);
      await page.locator('.cross').nth(0).click();
      if ((await look()).path.length !== 1) errors.push('repeat was allowed');
      await page.locator('#undo').click();
    }
    if (ring.impossible) {
      for (const c of [[0], [3], [2]]) await change(c);
      await page.locator('#ask').click();
      await shot('impossible');
      await press('Lay it down');
      await page.locator('#go').click();
      return;
    }
    if (ring.id === 'again') { // Learn "again" the way a player would.
      await change([0, 2]); await change([1]);
      for (let i = 0; i < 3; i++) { await page.locator('#again').click(); await idle(); }
    } else if (ring.finale) {
      await change([0, 2]); await change([1]);
      await page.locator('#again').click(); await page.locator('#again').click(); await idle();
      await change([0, 2]); await change([2]);
      await shot('finale-one-third');
      await page.locator('#again').click(); await idle();
      await shot('finale-two-thirds');
      await page.locator('#again').click(); await idle();
    } else {
      for (const c of ring.way || Core.solve(ring, [], ring.max, 3e6)) await change(c);
    }
    if (!(await look()).done) errors.push(ring.id + ' did not finish');
    if (ring.finale) return;
    await page.locator('#go').waitFor();
    if (shots) await idle();
    await shot(ring.id + '-done');
    await page.locator('#go').click();
  }

  await shot('title');
  await press(second ? 'Edda’s notebook' : 'Go up the tower');
  for (let guard = 0; guard < 60; guard++) {
    const s = await look();
    if (s.scene === 'act') { await shot('act' + s.act); await press('Go on'); continue; }
    if (s.scene === 'ring') { const last = s.ring.finale; await play(); if (last) break; continue; }
    await fits('map ' + s.act);
    await shot('map' + s.act);
    const pin = page.locator('.pin:not(.done):not(.waiting)').first();
    if (await pin.count()) await pin.click(); else await press('Let the month turn');
  }
  await page.locator('#rope').waitFor({ timeout: 15000 });
  await shot('rope');
  await page.reload(); // A closed tab at the climax must not lose the ending.
  await press('Go on');
  const again = await look();
  if (again.scene === 'ring') {
    await page.locator('#rope').waitFor({ timeout: 40000 }).catch(() => errors.push('reload lost the ending'));
  }
  await page.locator('#rope').click();
  await page.locator('#go').waitFor({ timeout: 15000 });
  await shot('third');
  await page.locator('#go').click();
  await shot('ledger');
  await press('Bells: four');
  await press('Go on');
  await press('What you rang');
  await shot('ribbons');
  await press('The bells are still yours');
  await shot('after');
  if (!second) {
  await press('Evenings');
  await page.getByLabel('A quarrel').check();
  await press('Ring');
  await play();
  // The second evening is rung from the keyboard.
  const evening = (await look()).ring;
  for (const c of Core.solve(evening, [], evening.max)) { for (const i of c) await page.keyboard.press(String(i + 1)); await page.keyboard.press('Enter'); }
  if (!(await look()).done) errors.push('keyboard play did not finish');
  await page.locator('#go').click();
  await press('Back');
  await press('Back');
  await press('The loom');
  await press('Five bells');
  await change([0, 2]); await change([1, 3]); await change([0, 2]);
  await shot('loom');
  await press('Keep it');
  await press('Back');
  await press('Edda’s notebook');
  await shot('notebook');
  await press('Go on');
  await shot('telling2');
  // The comfort that removes the limit really does remove it.
  await page.evaluate(() => { document.getElementById('opt-light').click(); });
  await page.locator('.pin').first().click();
  if (await page.getByText('of light').count()) errors.push('light still runs out');
  }
  const end = await page.evaluate(() => ({ kept: Game.look().save.kept.length, evenings: Game.look().save.evenings, rung: Object.keys(Game.look().save.done).length }));
  console.log(end, errors.length ? errors : 'no errors');
  await browser.close();
  process.exit(errors.length ? 1 : 0);
})().catch(e => { console.error(e.message.split('\n').slice(0, 6).join('\n')); process.exit(1); });
