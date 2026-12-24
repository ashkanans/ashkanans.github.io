// All sounds are synthesised, so there is nothing to download.
let ctx = null;
let master = null;

function ready() { return sound.on && ctx && ctx.state === 'running'; }

function tone(freq, start, length, { type = 'sine', gain = 0.3, to = null } = {}) {
  const t = ctx.currentTime + start;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (to) osc.frequency.exponentialRampToValueAtTime(to, t + length);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.006);
  g.gain.exponentialRampToValueAtTime(0.0001, t + length);
  osc.connect(g).connect(master);
  osc.start(t);
  osc.stop(t + length + 0.02);
}

function noise(start, length, { gain = 0.5, from = 6000, to = 200 } = {}) {
  const t = ctx.currentTime + start;
  const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * length), ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(from, t);
  filter.frequency.exponentialRampToValueAtTime(to, t + length);
  const g = ctx.createGain();
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + length);
  src.connect(filter).connect(g).connect(master);
  src.start(t);
}

let tock = false;
export const sound = {
  on: true,
  // must be called from a tap: phones keep audio off until then
  unlock() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ctx = new AC();
      master = ctx.createDynamicsCompressor();
      master.connect(ctx.destination);
    }
    if (ctx.state !== 'running') ctx.resume();
  },
  tick(panic) {
    if (!ready()) return;
    tock = !tock;
    tone((tock ? 1250 : 940) * (1 + panic * 0.12), 0, 0.05, { type: 'square', gain: 0.1 + panic * 0.05 });
  },
  snap() { if (!ready()) return; noise(0.1, 0.07, { gain: 0.5, from: 5000, to: 600 }); tone(170, 0.1, 0.14, { gain: 0.6, to: 60 }); },
  open() { if (!ready()) return; tone(140, 0, 0.22, { type: 'triangle', gain: 0.35, to: 420 }); },
  pop() { if (!ready()) return; tone(700, 0, 0.09, { gain: 0.4, to: 180 }); tone(1500, 0.14, 0.05, { gain: 0.12 }); },
  good() { if (!ready()) return; tone(660, 0, 0.1, { type: 'triangle', gain: 0.35 }); tone(990, 0.08, 0.16, { type: 'triangle', gain: 0.35 }); },
  boom() {
    if (!ready()) return;
    noise(0, 1.9, { gain: 1, from: 3800, to: 60 });
    noise(0, 0.12, { gain: 0.9, from: 9000, to: 2000 });
    tone(130, 0, 1.1, { gain: 1, to: 28 });
  },
  win() { if (!ready()) return; [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i * 0.13, i === 5 ? 0.6 : 0.15, { type: 'triangle', gain: 0.35 })); },
};
document.addEventListener('visibilitychange', () => { if (!document.hidden && ctx && ctx.state !== 'running') ctx.resume(); });
document.addEventListener('pointerdown', () => { if (ctx && ctx.state !== 'running') ctx.resume(); });
