// Church bells made from sine waves. Each bell is a set of partials: the low
// hum, the strike note, and the minor third that makes a bell sound like a bell.
(function () {
  'use strict';
  // D major, highest to lowest. Edda's bell is the third, F sharp. When she is
  // gone the chord is neither major nor minor, until the last scene.
  const pitch = [440, 392, 369.99, 329.63, 293.66];
  const partials = [[0.5, 0.5, 6.5], [1, 0.75, 3.6], [1.2, 0.5, 2.6], [1.5, 0.22, 1.8], [2, 0.6, 1.7], [2.67, 0.2, 0.9], [3.01, 0.16, 0.7], [4.1, 0.09, 0.4]];
  let ctx, out, wet, volume = 0.8, wind;

  function start() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    out = ctx.createGain();
    out.gain.value = volume;
    const squash = ctx.createDynamicsCompressor();
    out.connect(squash).connect(ctx.destination);
    // The valley answers: a soft, dark reverb.
    const len = ctx.sampleRate * 3.2, room = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = room.getChannelData(c);
      let low = 0;
      for (let i = 0; i < len; i++) { low += (Math.random() * 2 - 1 - low) * 0.18; d[i] = low * Math.pow(1 - i / len, 2.6); }
    }
    const verb = ctx.createConvolver();
    verb.buffer = room;
    wet = ctx.createGain();
    wet.gain.value = 0.55;
    wet.connect(verb).connect(out);
  }

  function bell(i, delay, opts) {
    if (!ctx) return;
    const o = opts || {}, t = ctx.currentTime + (delay || 0) + 0.01, f = pitch[i];
    const g = ctx.createGain(), pan = ctx.createStereoPanner ? ctx.createStereoPanner() : ctx.createGain();
    if (pan.pan) pan.pan.value = (i - 2) * 0.18;
    g.gain.value = (o.muffled ? 0.1 : 0.16) * (o.level || 1);
    g.connect(pan); pan.connect(out); pan.connect(wet);
    for (const [ratio, amp, decay] of partials) {
      if (o.muffled && ratio > 1.6) continue;
      const osc = ctx.createOscillator(), e = ctx.createGain(), d = decay * (o.muffled ? 0.55 : 1);
      osc.frequency.value = f * ratio * (1 + (i % 2 ? 0.0012 : -0.0008) * ratio);
      e.gain.setValueAtTime(0, t);
      e.gain.linearRampToValueAtTime(amp, t + (o.muffled ? 0.02 : 0.004));
      e.gain.exponentialRampToValueAtTime(0.0008, t + d);
      osc.connect(e).connect(g);
      osc.start(t); osc.stop(t + d + 0.05);
    }
  }

  function row(order, gap, opts) {
    const step = (opts && opts.step) || 0.15;
    order.forEach((b, i) => { if (i !== gap) bell(b, i * step, opts); });
  }

  // A soft wooden knock for a change that can't be rung.
  function knock() {
    if (!ctx) return;
    const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(70, t + 0.12);
    g.gain.setValueAtTime(0.22, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
    o.connect(g).connect(out); o.start(t); o.stop(t + 0.2);
  }

  function weather(level) {
    if (!ctx) return;
    if (!wind) {
      const len = ctx.sampleRate * 6, b = ctx.createBuffer(1, len, ctx.sampleRate), d = b.getChannelData(0);
      let low = 0;
      for (let i = 0; i < len; i++) { low += (Math.random() * 2 - 1 - low) * 0.03; d[i] = low * Math.sin(Math.PI * i / len); }
      const src = ctx.createBufferSource();
      src.buffer = b; src.loop = true;
      wind = ctx.createGain(); wind.gain.value = 0;
      src.connect(wind).connect(out); src.start();
    }
    wind.gain.linearRampToValueAtTime(level, ctx.currentTime + 3);
  }

  function setVolume(v) { volume = v; if (out) out.gain.value = v; }
  window.Sound = { start, bell, row, knock, weather, setVolume };
})();
