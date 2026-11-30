/* Original background music — synthesised live with the Web Audio API.
   Raag Bhupali (S R G P D) bansuri melody over a tanpura drone, soft temple bell.
   No audio file, no copyrighted material. Created only after a user tap. */
window.createWeddingMusic = function () {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  const ctx = new AC();
  const SA = 146.83; // D3 — warm, traditional pitch for tanpura
  const R = { D_: 5 / 6, S: 1, R: 9 / 8, G: 5 / 4, P: 3 / 2, D: 5 / 3, S2: 2, R2: 9 / 4, G2: 5 / 2 };
  const BEAT = 0.58;

  /* ----- mix bus with generated hall reverb ----- */
  const master = ctx.createGain(); master.gain.value = 0;
  const bus = ctx.createGain();
  const dry = ctx.createGain(); dry.gain.value = 0.78;
  const wet = ctx.createGain(); wet.gain.value = 0.42;
  const verb = ctx.createConvolver();
  const len = Math.floor(ctx.sampleRate * 3.4), ir = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.8); }
  verb.buffer = ir;
  const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -18; comp.ratio.value = 3;
  bus.connect(dry).connect(master); bus.connect(verb).connect(wet).connect(master);
  master.connect(comp).connect(ctx.destination);

  /* ----- tanpura pluck: bright harmonic-rich string with long decay ----- */
  function pluck(freq, t, vol) {
    const g = ctx.createGain(), lp = ctx.createBiquadFilter();
    lp.type = "lowpass"; lp.frequency.setValueAtTime(3200, t); lp.frequency.exponentialRampToValueAtTime(700, t + 3);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t + 4.2);
    [[1, 1], [2, 0.5], [3, 0.32], [4, 0.2], [5, 0.12]].forEach(([h, a], i) => {
      const o = ctx.createOscillator(), og = ctx.createGain();
      o.type = i ? "sine" : "triangle"; o.frequency.value = freq * h * (1 + (Math.random() - 0.5) * 0.0015); og.gain.value = a;
      o.connect(og).connect(lp); o.start(t); o.stop(t + 4.3);
    });
    lp.connect(g).connect(bus);
  }

  /* ----- bansuri voice with vibrato, breath and meend (glide) ----- */
  let lastFreq = SA * 2;
  function flute(freq, t, dur) {
    const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), g2 = ctx.createGain(), lp = ctx.createBiquadFilter();
    o.type = "sine"; o2.type = "triangle"; g2.gain.value = 0.12;
    o.frequency.setValueAtTime(lastFreq, t); o.frequency.exponentialRampToValueAtTime(freq, t + Math.min(0.16, dur * 0.3));
    o2.frequency.setValueAtTime(lastFreq * 2, t); o2.frequency.exponentialRampToValueAtTime(freq * 2, t + Math.min(0.16, dur * 0.3));
    const lfo = ctx.createOscillator(), lfoG = ctx.createGain();
    lfo.frequency.value = 5.2; lfoG.gain.setValueAtTime(0, t); lfoG.gain.linearRampToValueAtTime(freq * 0.007, t + Math.min(0.5, dur));
    lfo.connect(lfoG); lfoG.connect(o.frequency);
    lp.type = "lowpass"; lp.frequency.value = 2600;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.24, t + 0.09);
    g.gain.setValueAtTime(0.22, t + dur * 0.75); g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.25);
    o.connect(g); o2.connect(g2).connect(g); g.connect(lp).connect(bus);
    // breath noise
    const nb = ctx.createBuffer(1, ctx.sampleRate * 0.25, ctx.sampleRate), nd = nb.getChannelData(0);
    for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    const n = ctx.createBufferSource(), bp = ctx.createBiquadFilter(), ng = ctx.createGain();
    n.buffer = nb; bp.type = "bandpass"; bp.frequency.value = freq * 3; bp.Q.value = 1.2;
    ng.gain.setValueAtTime(0.05, t); ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
    n.connect(bp).connect(ng).connect(bus); n.start(t);
    [o, o2, lfo].forEach((x) => { x.start(t); x.stop(t + dur + 0.35); });
    lastFreq = freq;
  }

  /* ----- temple bell (inharmonic partials) ----- */
  function bell(t) {
    [[1, 0.5], [2.76, 0.25], [5.4, 0.12], [8.93, 0.06]].forEach(([r, a]) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = 880 * r; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(a * 0.12, t + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 3.5); o.connect(g).connect(bus); o.start(t); o.stop(t + 3.6);
    });
  }

  /* ----- composition: Bhupali phrases ----- */
  const PHRASES = [
    "S:2 R:1 G:1 P:2 G:1 R:1 S:4",
    "G:1 P:1 D:2 P:1 G:1 R:2 G:1 S:3",
    "P:1 D:1 S2:3 D:1 P:1 G:2 R:1 S:3",
    "D_:1 S:1 R:2 G:2 R:1 S:1 D_:1 S:3",
    "G:2 P:1 D:1 S2:2 R2:1 S2:1 D:2 P:4",
    "S2:2 D:1 P:1 G:2 P:1 G:1 R:1 S:4"
  ].map((p) => p.split(" ").map((x) => { const [n, b] = x.split(":"); return [R[n], +b]; }));

  let running = false, timer = null, nextTanpura = 0, nextPhrase = 0, tIdx = 0, pIdx = 0, phraseCount = 0;
  const TANPURA = [R.P / 2, 1, 1, 0.5]; // Pa (mandra) · Sa · Sa · Sa (low)

  function schedule() {
    const ahead = ctx.currentTime + 1.2;
    while (nextTanpura < ahead) {
      pluck(SA * TANPURA[tIdx % 4], nextTanpura, tIdx % 4 === 3 ? 0.18 : 0.12);
      nextTanpura += BEAT * 2; tIdx++;
    }
    while (nextPhrase < ahead) {
      const ph = PHRASES[pIdx % PHRASES.length];
      let t = nextPhrase;
      ph.forEach(([r, b]) => { flute(SA * 2 * r, t, b * BEAT); t += b * BEAT; });
      if (phraseCount % 4 === 0) bell(nextPhrase);
      nextPhrase = t + BEAT * 3; // breathing space
      phraseCount++;
      pIdx = (pIdx + 1 + (Math.random() < 0.3 ? 1 : 0)) % PHRASES.length;
    }
  }

  return {
    play() {
      if (running) return; running = true;
      ctx.resume();
      const now = ctx.currentTime;
      nextTanpura = now + 0.1; nextPhrase = now + BEAT * 4;
      master.gain.cancelScheduledValues(now); master.gain.setValueAtTime(master.gain.value, now); master.gain.linearRampToValueAtTime(0.55, now + 2.5);
      schedule(); timer = setInterval(schedule, 250);
    },
    pause() {
      if (!running) return; running = false;
      clearInterval(timer);
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now); master.gain.setValueAtTime(master.gain.value, now); master.gain.linearRampToValueAtTime(0, now + 0.8);
      setTimeout(() => { if (!running) ctx.suspend(); }, 900);
    }
  };
};
