// All sounds are synthesised, so there is nothing to download.
// Most of the energy sits between 300 and 3000 Hz, because phone speakers can't play deep bass.
let ctx = null;
let master = null;
let silentLoop = null;

// iPhones mute web audio in silent mode unless the page says it is a media player.
const session = navigator.audioSession;
const isIOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
function claimMedia() {
  if (session) { try { session.type = 'playback'; } catch { /* keep the default */ } return; }
  if (!isIOS) return;
  // Older iPhones: a silent <audio> loop moves the page onto the media channel.
  if (!silentLoop) {
    const n = 4000;
    const wav = new DataView(new ArrayBuffer(44 + n));
    const text = (at, s) => [...s].forEach((c, i) => wav.setUint8(at + i, c.charCodeAt(0)));
    text(0, 'RIFF'); wav.setUint32(4, 36 + n, true); text(8, 'WAVEfmt ');
    wav.setUint32(16, 16, true); wav.setUint16(20, 1, true); wav.setUint16(22, 1, true);
    wav.setUint32(24, 8000, true); wav.setUint32(28, 8000, true); wav.setUint16(32, 1, true); wav.setUint16(34, 8, true);
    text(36, 'data'); wav.setUint32(40, n, true);
    for (let i = 0; i < n; i++) wav.setUint8(44 + i, 128);
    silentLoop = new Audio(URL.createObjectURL(new Blob([wav], { type: 'audio/wav' })));
    silentLoop.loop = true;
    silentLoop.setAttribute('playsinline', '');
  }
  silentLoop.play().catch(() => {});
}

function wake() {
  if (!sound.on) return;
  claimMedia();
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -10;
    limiter.ratio.value = 12;
    limiter.attack.value = 0.002;
    limiter.release.value = 0.12;
    master = ctx.createGain();
    master.gain.value = 1.3;
    const out = ctx.createGain(); // the limiter adds its own boost, so bring the peaks back under 1
    out.gain.value = 0.62;
    master.connect(limiter).connect(out).connect(ctx.destination);
  }
  // 'suspended' before the first tap, 'interrupted' after a phone call on iPhone
  if (ctx.state !== 'running') ctx.resume().catch(() => {});
}

// Sounds caused by a tap may be scheduled while the audio is still waking up. Ticks may not, or they would pile up.
const ready = (mustRun) => sound.on && ctx && (ctx.state === 'running' || !mustRun);

function tone(freq, start, length, { type = 'sine', gain = 0.3, to = null } = {}) {
  const t = ctx.currentTime + start;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (to) osc.frequency.exponentialRampToValueAtTime(to, t + length);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.004);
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

function tickAt(start, high, panic) {
  tone((high ? 1500 : 1100) * (1 + panic * 0.15), start, 0.07, { type: 'square', gain: 0.75 + panic * 0.2 });
  noise(start, 0.02, { gain: 0.8, from: 8000, to: 3000 });
}
function boomAt(start) {
  noise(start, 2, { gain: 1.4, from: 7000, to: 150 });
  noise(start, 0.18, { gain: 1.2, from: 12000, to: 3000 });
  tone(420, start, 0.9, { type: 'sawtooth', gain: 0.8, to: 45 });
  tone(150, start, 1.2, { gain: 0.9, to: 35 });
}

let tock = false;
export const sound = {
  on: true,
  unlock: wake, // must be called from a tap: phones keep audio off until then
  tick(panic) { if (!ready(true)) return; tock = !tock; tickAt(0, tock, panic); },
  snap() { if (!ready()) return; noise(0.1, 0.09, { gain: 1, from: 7000, to: 900 }); tone(480, 0.1, 0.15, { type: 'triangle', gain: 0.8, to: 120 }); },
  open() { if (!ready()) return; tone(260, 0, 0.24, { type: 'triangle', gain: 0.7, to: 780 }); },
  pop() { if (!ready()) return; tone(900, 0, 0.12, { type: 'triangle', gain: 0.8, to: 260 }); tone(1700, 0.15, 0.06, { gain: 0.4 }); },
  good() { if (!ready()) return; tone(660, 0, 0.12, { type: 'triangle', gain: 0.8 }); tone(990, 0.09, 0.2, { type: 'triangle', gain: 0.8 }); },
  boom() { if (ready()) boomAt(0); },
  win() { if (!ready()) return; [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i * 0.13, i === 5 ? 0.6 : 0.15, { type: 'triangle', gain: 0.8 })); },
  test() { if (!ready()) return; for (let i = 0; i < 5; i++) tickAt(0.1 + i * 0.22, i % 2 === 0, i > 2 ? 2 : 0); boomAt(1.25); },
};

if (session) claimMedia(); // needs no tap, and works best before any audio starts
// Every tap wakes the audio again, in case a call, a lock screen or another app stopped it.
['touchend', 'click', 'keydown'].forEach((type) => document.addEventListener(type, wake, { capture: true, passive: true }));
document.addEventListener('visibilitychange', () => {
  if (document.hidden) silentLoop?.pause();
  else if (ctx) wake();
});
