import { WORDS } from './words.js?v=2';
import { sound } from './sound.js?v=2';

const $ = (id) => document.getElementById(id);
const stage = $('stage');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

const COLORS = ['green', 'orange', 'blue', 'purple', 'yellow', 'pink'];
const BOOM_COST = 3;
const SKIP_COST = 1;
const GRACE = 5000; // the pair that has just been handed the croc always gets this long

/* ---------- saved setup ---------- */
const store = {
  get(key, fallback) { try { return JSON.parse(localStorage.getItem('crocoboom.' + key)) ?? fallback; } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem('crocoboom.' + key, JSON.stringify(value)); } catch { /* private mode */ } },
};
const setup = Object.assign(
  { teams: [{ color: 'green', players: ['', ''] }, { color: 'orange', players: ['', ''] }], levels: ['easy', 'medium'], clue: 'any', fuse: '75', timer: 'secret', teeth: '10' },
  store.get('setup', {}),
);
const seen = store.get('seen', { easy: [], medium: [], hard: [] });

let game = null;

/* ---------- helpers ---------- */
const rand = (n) => {
  if (!window.crypto?.getRandomValues) return Math.floor(Math.random() * n);
  const limit = Math.floor(2 ** 32 / n) * n; // redraw above this, so every word is equally likely
  const box = new Uint32Array(1);
  do crypto.getRandomValues(box); while (box[0] >= limit);
  return box[0] % n;
};
const pick = (list) => list[rand(list.length)];
const shuffled = (list) => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = rand(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const buzz = (pattern) => { if (navigator.vibrate) navigator.vibrate(pattern); };

function pairName(team) {
  const names = team.players.filter(Boolean);
  return names.length ? names.join(' & ') : `${cap(team.color)} croc`;
}
const teethLeft = (team) => team.teeth.filter(Boolean).length;
const teethText = (n) => `${n} ${n === 1 ? 'tooth' : 'teeth'}`;

function fitText(el, max, min, maxHeight) {
  let size = max;
  el.style.fontSize = size + 'px';
  while (size > min && (el.scrollWidth > el.clientWidth + 1 || el.offsetHeight > maxHeight)) { size -= 2; el.style.fontSize = size + 'px'; }
}

/* ---------- the croc ---------- */
const TOOTH = '<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path class="gum" d="M8 0H92C80 16 20 16 8 0Z" fill="#c23a56"/><g class="ivory"><path d="M2 0H98C90 40 62 98 50 98S10 40 2 0Z" fill="#fff6dc"/><path d="M68 0H98C90 40 62 98 50 98C62 76 72 40 68 0Z" fill="#ecd9a6"/><path d="M2 0C10 40 38 98 50 98S90 40 98 0" fill="none" stroke="#6b1026" stroke-width="3.5" vector-effect="non-scaling-stroke"/></g></svg>';

function drawTeeth(teeth) {
  const n = teeth.length;
  const w = 200 / (n + 1);
  const row = (start) => teeth.map((has, i) => (i % 2 === start
    ? `<div class="tooth${has ? '' : ' gone'}" data-i="${i}" style="left:${(i * w) / 2}%;width:${w}%">${TOOTH}</div>` : '')).join('');
  $('upperTeeth').innerHTML = row(0);
  $('lowerTeeth').innerHTML = row(1);
}

function layout() {
  const W = stage.clientWidth;
  const H = stage.clientHeight;
  const view = stage.dataset.view;
  const low = H < 540;
  const short = !low && H < 720;
  stage.classList.toggle('low', low);
  stage.classList.toggle('short', short);
  const n = game && view !== 'setup' && view !== 'home' ? game.size : +setup.teeth;
  const th = Math.round(Math.min((2 * W) / (n + 1), 84, H * (short ? 0.085 : 0.1)));
  const ui = document.querySelector(`.jaw-ui[data-for="${view}"]`);
  const uiH = ui ? ui.offsetHeight : 0;
  const safeTop = parseFloat(getComputedStyle(document.querySelector('.topbar')).top) || 0;
  let up = H / 2 - th / 2;
  let lo = H / 2 + th / 2;
  if (view === 'setup') { up = safeTop + 60; lo = H - uiH; }
  if (view === 'home' || view === 'turn' || view === 'final') { up = safeTop + (low ? 56 : short ? 126 : 166); lo = H - uiH; }
  if (view === 'boom') { up = -th * 2; lo = H + th * 2; }
  stage.style.setProperty('--up', up + 'px');
  stage.style.setProperty('--lo', lo + 'px');
  stage.style.setProperty('--th', th + 'px');
  $('countdown').style.fontSize = Math.min(200, (lo - up) * 0.43) * 0.17 + 'px';
  if (view === 'turn') fitText($('word'), low ? 44 : 72, 22, (lo - up) * 0.54 - th * 0.8 - 36);
  if (view === 'final') fitText($('winner'), 46, 16, 150);
  if (view === 'closed') fitText($('passName'), low ? 44 : 68, 16, H / 2 - th / 2 - 74 - 30 - safeTop - (low ? 20 : short ? 110 : 150));
}

function show(view, team) {
  stage.dataset.view = view;
  if (team) {
    stage.dataset.team = team.color;
    document.querySelector('meta[name=theme-color]').content = getComputedStyle(stage).getPropertyValue('--skin').trim();
  }
  layout();
}

function snapShut() {
  sound.snap();
  buzz(30);
  stage.classList.remove('snap');
  void stage.offsetWidth;
  stage.classList.add('snap');
}

/* ---------- setup screen ---------- */
function renderTeams() {
  $('teams').innerHTML = '';
  setup.teams.forEach((team, t) => {
    const el = document.createElement('div');
    el.className = 'pair';
    el.dataset.team = team.color;
    [0, 1].forEach((p) => {
      const input = document.createElement('input');
      input.maxLength = 14;
      input.value = team.players[p];
      input.placeholder = `Player ${t * 2 + p + 1}`;
      input.setAttribute('aria-label', `${cap(team.color)} pair, player ${p + 1}`);
      input.enterKeyHint = 'next';
      input.addEventListener('input', () => { team.players[p] = input.value.trim(); save(); });
      input.addEventListener('keydown', (e) => {
        if (e.key !== 'Enter') return;
        e.preventDefault();
        const all = [...$('teams').querySelectorAll('input')];
        const next = all[all.indexOf(input) + 1];
        if (next) next.focus(); else input.blur();
      });
      el.append(input);
      if (p === 0) el.insertAdjacentHTML('beforeend', '<span class="amp">&amp;</span>');
    });
    if (setup.teams.length > 2) {
      const del = document.createElement('button');
      del.type = 'button';
      del.setAttribute('aria-label', `Remove the ${team.color} pair`);
      del.innerHTML = '<svg viewBox="0 0 20 20"><path d="M4 4l12 12M16 4L4 16"/></svg>';
      del.onclick = () => { setup.teams.splice(t, 1); save(); renderTeams(); };
      el.append(del);
    }
    $('teams').append(el);
  });
  $('addTeam').disabled = setup.teams.length >= COLORS.length;
}
const save = () => store.set('setup', setup);

$('addTeam').onclick = () => {
  const color = COLORS.find((c) => !setup.teams.some((t) => t.color === c));
  setup.teams.push({ color, players: ['', ''] });
  save();
  renderTeams();
};
$('shuffle').onclick = () => {
  const names = shuffled(setup.teams.flatMap((t) => t.players));
  setup.teams.forEach((t, i) => { t.players = [names[i * 2], names[i * 2 + 1]]; });
  save();
  renderTeams();
  sound.pop();
};
function syncOptions() {
  document.querySelectorAll('#setup [name=level]').forEach((el) => { el.checked = setup.levels.includes(el.value); });
  ['clue', 'fuse', 'timer', 'teeth'].forEach((name) => { const el = document.querySelector(`#setup [name=${name}][value="${setup[name]}"]`); if (el) el.checked = true; });
}
$('setup').addEventListener('change', (e) => {
  const { name, value } = e.target;
  if (name === 'level') {
    const levels = [...document.querySelectorAll('#setup [name=level]:checked')].map((el) => el.value);
    if (!levels.length) { e.target.checked = true; return; } // at least one level stays on
    setup.levels = levels;
  } else if (name) {
    setup[name] = value;
    if (name === 'teeth') { drawTeeth(Array(+value).fill(true)); layout(); }
  }
  save();
});
$('setup').addEventListener('submit', (e) => e.preventDefault());

function goHome() { game = null; drawTeeth(Array(+setup.teeth).fill(true)); $('round').textContent = ''; show('home', { color: 'green' }); }
function goSetup() { game = null; drawTeeth(Array(+setup.teeth).fill(true)); $('round').textContent = ''; renderTeams(); syncOptions(); show('setup', { color: 'green' }); }

/* ---------- words ---------- */
function drawWord() {
  const level = pick(setup.levels);
  const used = new Set(seen[level]);
  let left = WORDS[level].filter((w) => !used.has(w)); // nothing repeats until the whole deck has been played
  if (!left.length) { seen[level] = []; left = WORDS[level]; }
  const word = pick(left);
  seen[level].push(word);
  store.set('seen', seen);
  return word;
}

/* ---------- game flow ---------- */
function startGame() {
  const size = +setup.teeth;
  game = {
    size,
    round: 0,
    turn: rand(setup.teams.length),
    teams: setup.teams.map((t) => ({ color: t.color, players: [...t.players], teeth: Array(size).fill(true), actor: rand(2), guessed: 0, skipped: 0, booms: 0 })),
    fastest: null,
  };
  keepAwake();
  newBomb();
}

function newBomb() {
  game.round++;
  const base = +setup.fuse * 1000;
  game.left = setup.timer === 'visible' ? base : base * (0.7 + Math.random() * 0.6);
  game.total = game.left;
  // where the ticking speeds up moves around, so nobody can count it out
  game.marks = [0.35 + Math.random() * 0.2, 0.1 + Math.random() * 0.1];
  game.lit = false;
  handOver('starts');
}

function handOver(kind) {
  const team = game.teams[game.turn];
  const [actor, guesser] = team.actor ? [team.players[1], team.players[0]] : team.players;
  game.word = null;
  game.closedAt = performance.now();
  if (game.lit) game.left = Math.max(game.left, GRACE);
  $('round').textContent = `Bomb ${game.round}`;
  $('passLabel').textContent = kind === 'starts' ? 'First up' : 'Pass the croc to';
  $('passName').textContent = actor || `${cap(team.color)}`;
  $('open').textContent = game.lit ? 'Open wide' : 'Open and light the fuse';
  $('guessLine').textContent = guesser ? `${guesser} guesses, so no peeking!` : actor ? 'Your partner guesses, so no peeking!' : 'Swap roles each turn. The guesser looks away!';
  show('closed');
  snapShut();
  // change skin once the teeth have met
  setTimeout(() => { if (game && stage.dataset.view === 'closed') { drawTeeth(team.teeth); show('closed', team); } }, reduced ? 0 : 150);
}

function openWide() {
  if (!game || stage.dataset.view !== 'closed' || performance.now() - game.closedAt < 550) return; // ignore double taps
  if (!game.lit) { game.lit = true; startClock(); }
  sound.open();
  newWord();
  game.openedAt = performance.now();
  show('turn');
}

function newWord() {
  game.word = drawWord();
  $('word').textContent = game.word;
  $('clue').textContent = { any: 'Talk or act. Never say the word.', act: 'Act it out. No talking!', say: 'Describe it. Never say the word.' }[setup.clue];
  const team = game.teams[game.turn];
  const last = teethLeft(team) <= SKIP_COST;
  $('skip').disabled = last;
  $('skip').textContent = last ? "Last tooth, can't skip" : 'Skip, lose 1 tooth';
  $('word').classList.remove('pop');
  void $('word').offsetWidth;
  $('word').classList.add('pop');
}

function gotIt() {
  if (stage.dataset.view !== 'turn') return;
  const team = game.teams[game.turn];
  const took = performance.now() - game.openedAt;
  team.guessed++;
  if (!game.fastest || took < game.fastest.took) game.fastest = { took, word: game.word, team };
  team.actor = 1 - team.actor;
  game.turn = (game.turn + 1) % game.teams.length;
  sound.good();
  handOver('pass');
}

function skip() {
  if (stage.dataset.view !== 'turn') return;
  const team = game.teams[game.turn];
  if (teethLeft(team) <= SKIP_COST) return;
  loseTeeth(team, SKIP_COST);
  team.skipped++;
  sound.pop();
  buzz(20);
  newWord();
  game.openedAt = performance.now();
  layout();
}

function loseTeeth(team, count) {
  const box = stage.getBoundingClientRect();
  for (let i = 0; i < count; i++) {
    const standing = team.teeth.map((has, k) => (has ? k : -1)).filter((k) => k >= 0);
    if (!standing.length) return;
    const k = pick(standing);
    team.teeth[k] = false;
    const el = document.querySelector(`.tooth[data-i="${k}"]`);
    if (el) {
      const r = el.getBoundingClientRect();
      fx.tooth(r.left - box.left + r.width / 2, r.top - box.top + r.height / 2, Math.min(r.width, 60), count > 1);
      el.classList.add('gone');
    }
  }
}

function explode() {
  stopClock();
  const team = game.teams[game.turn];
  const word = game.word;
  const lost = Math.min(BOOM_COST, teethLeft(team));
  loseTeeth(team, BOOM_COST);
  team.booms++;
  sound.boom();
  buzz([400, 60, 200]);
  fx.explosion(stage.clientWidth / 2, stage.clientHeight * 0.36);
  document.querySelectorAll('dialog[open]').forEach((d) => d.close());
  $('boomWho').textContent = `${pairName(team)} ${team.players.filter(Boolean).length > 1 ? 'lose' : 'loses'} ${teethText(lost)}`;
  $('boomWord').textContent = word ? `The word was “${word}”.` : 'They never even saw a word.';
  board($('boomBoard'), game.teams);
  const over = game.teams.some((t) => teethLeft(t) === 0);
  $('next').textContent = over ? 'See who won' : 'Next bomb';
  $('next').disabled = true;
  setTimeout(() => { $('next').disabled = false; }, 900);
  drawBurst();
  stage.dataset.panic = 0;
  show('boom');
  stage.classList.remove('shake', 'snap');
  void stage.offsetWidth;
  stage.classList.add('shake');
}

function afterBoom() {
  if (game.teams.some((t) => teethLeft(t) === 0)) return finish();
  const team = game.teams[game.turn];
  team.actor = 1 - team.actor;
  newBomb(); // the pair that blew up opens the next one
}

function finish() {
  const ranked = [...game.teams].sort((a, b) => teethLeft(b) - teethLeft(a));
  const best = teethLeft(ranked[0]);
  const winners = ranked.filter((t) => teethLeft(t) === best);
  const solo = winners.length === 1;
  $('winner').textContent = solo
    ? `${pairName(winners[0])} ${winners[0].players.filter(Boolean).length > 1 ? 'win' : 'wins'}!`
    : "It's a tie!";
  board($('finalBoard'), ranked);
  const total = game.teams.reduce((s, t) => s + t.guessed, 0);
  const rows = [['Words guessed', total], ['Bombs', game.round]];
  if (game.fastest) rows.push(['Fastest guess', `${game.fastest.word}, ${(game.fastest.took / 1000).toFixed(1)} s`], ['By', pairName(game.fastest.team)]);
  $('stats').replaceChildren(...rows.map(([k, v]) => {
    const div = document.createElement('div');
    const dt = document.createElement('dt'); dt.textContent = k;
    const dd = document.createElement('dd'); dd.textContent = v;
    div.append(dt, dd);
    return div;
  }));
  $('round').textContent = '';
  drawTeeth(winners[0].teeth);
  show('final', winners[0]);
  document.querySelector('.screen[data-for=final]').scrollTop = 0;
  sound.win();
  letSleep();
}

function board(list, teams) {
  list.replaceChildren(...teams.map((t) => {
    const li = document.createElement('li');
    li.dataset.team = t.color;
    const who = document.createElement('div'); who.className = 'who';
    const name = document.createElement('span'); name.textContent = pairName(t);
    const lost = game.size - teethLeft(t);
    const pts = document.createElement('span'); pts.className = 'pts'; pts.textContent = lost ? `−${lost}` : '0';
    pts.setAttribute('aria-label', `${teethText(teethLeft(t))} left`);
    who.append(name, pts);
    const mini = document.createElement('div'); mini.className = 'mini';
    mini.innerHTML = t.teeth.map((has) => `<i class="${has ? '' : 'gone'}"></i>`).join('');
    li.append(who, mini);
    return li;
  }));
}

/* ---------- the clock ---------- */
let clock = null;
let last = 0;
let nextTick = 0;
function startClock() { stopClock(); last = performance.now(); nextTick = 0; clock = setInterval(tick, 50); tick(); }
function stopClock() { clearInterval(clock); clock = null; }
function tick() {
  const now = performance.now();
  const dt = now - last;
  last = now;
  game.left -= dt;
  nextTick -= dt;
  if (game.left <= 0) { explode(); return; }
  const f = game.left / game.total;
  const panic = f < game.marks[1] ? 2 : f < game.marks[0] ? 1 : 0;
  const beat = [1000, 520, 240][panic];
  if (stage.dataset.panic !== String(panic)) { stage.dataset.panic = panic; stage.style.setProperty('--beat', beat + 'ms'); }
  $('countdown').textContent = setup.timer === 'visible' ? Math.ceil(game.left / 1000) : '';
  if (nextTick <= 0) { sound.tick(panic); nextTick = beat; }
}

/* ---------- pause ---------- */
let pausedAt = 0;
function pause() {
  if (!game || !['closed', 'turn'].includes(stage.dataset.view) || $('paused').open) return;
  stopClock();
  pausedAt = performance.now();
  stage.classList.add('paused');
  $('paused').showModal();
}
function resume() {
  stage.classList.remove('paused');
  $('paused').close();
  if (game) { const gap = performance.now() - pausedAt; game.openedAt += gap; game.closedAt += gap; }
  if (game && game.lit) startClock();
  keepAwake();
}
$('paused').addEventListener('cancel', (e) => { e.preventDefault(); resume(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });

let lock = null;
async function keepAwake() { try { lock = await navigator.wakeLock.request('screen'); } catch { /* not supported */ } }
function letSleep() { if (lock) { lock.release().catch(() => {}); lock = null; } }

/* ---------- explosion drawing ---------- */
function drawBurst() {
  const star = (points, outer, inner) => {
    let d = '';
    for (let i = 0; i < points * 2; i++) {
      const r = (i % 2 ? inner : outer) * (0.86 + Math.random() * 0.28);
      const a = (i / (points * 2)) * Math.PI * 2;
      d += `${i ? 'L' : 'M'}${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
    }
    return d + 'Z';
  };
  $('burstA').setAttribute('d', star(14, 88, 56));
  $('burstB').setAttribute('d', star(13, 58, 38));
  $('burstC').setAttribute('d', star(12, 36, 24));
}

const fx = (() => {
  const canvas = $('fx');
  const ctx = canvas.getContext('2d');
  let bits = [];
  let raf = 0;
  let prev = 0;
  function frame(t) {
    const dt = Math.min((t - prev) / 1000, 0.04);
    prev = t;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const W = stage.clientWidth;
    const H = stage.clientHeight;
    if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) { canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    bits = bits.filter((b) => b.y < H + 80 && b.life > 0);
    for (const b of bits) {
      b.vy += 1500 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.r += b.vr * dt; b.life -= dt;
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.r);
      ctx.fillStyle = b.color;
      if (b.tooth) {
        const s = b.size / 2;
        ctx.strokeStyle = '#1b1118'; ctx.lineWidth = 3; ctx.lineJoin = 'round';
        ctx.beginPath(); ctx.moveTo(-s, -s); ctx.lineTo(s, -s);
        ctx.bezierCurveTo(s * 0.8, 0, s * 0.3, s * 1.2, 0, s * 1.2);
        ctx.bezierCurveTo(-s * 0.3, s * 1.2, -s * 0.8, 0, -s, -s);
        ctx.closePath(); ctx.fill(); ctx.stroke();
      } else { ctx.fillRect(-b.size / 2, -b.size / 2, b.size, b.size); }
      ctx.restore();
    }
    raf = bits.length ? requestAnimationFrame(frame) : 0;
    if (!raf) ctx.clearRect(0, 0, W, H);
  }
  const go = () => { if (!raf) { prev = performance.now(); raf = requestAnimationFrame(frame); } };
  return {
    tooth(x, y, size, hard) {
      if (reduced) return;
      bits.push({ x, y, vx: (Math.random() - 0.5) * (hard ? 900 : 300), vy: hard ? -500 - Math.random() * 500 : -420, r: 0, vr: (Math.random() - 0.5) * 16, size, life: 4, color: '#fff6dc', tooth: true });
      go();
    },
    explosion(x, y) {
      if (reduced) return;
      const colors = ['#1b1118', '#b3173c', '#fff6dc', '#ffd23f'];
      for (let i = 0; i < 70; i++) {
        const a = Math.random() * Math.PI * 2;
        const v = 300 + Math.random() * 900;
        bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 250, r: a, vr: (Math.random() - 0.5) * 14, size: 6 + Math.random() * 16, life: 3, color: pick(colors) });
      }
      go();
    },
  };
})();

/* ---------- buttons ---------- */
$('play').onclick = () => { sound.unlock(); snapShut(); goSetup(); };
$('howto').onclick = () => { sound.unlock(); $('rules').showModal(); $('rules').scrollTop = 0; };
$('back').onclick = goHome;
$('start').onclick = () => { sound.unlock(); document.activeElement?.blur(); startGame(); };
$('open').onclick = openWide;
$('gotit').onclick = gotIt;
$('skip').onclick = skip;
$('next').onclick = afterBoom;
$('again').onclick = startGame;
$('change').onclick = goSetup;
$('pause').onclick = pause;
$('resume').onclick = resume;
$('quit').onclick = () => { stage.classList.remove('paused'); $('paused').close(); stage.dataset.panic = 0; letSleep(); goSetup(); };
$('sound').onclick = () => { const on = !sound.on; sound.on = on; store.set('sound', on); $('sound').setAttribute('aria-pressed', on); if (on) { sound.unlock(); sound.pop(); } };

$('testSound').onclick = () => {
  if (!sound.on) $('sound').click();
  sound.unlock();
  sound.test();
  buzz([20, 200, 20, 200, 20]);
  $('soundHelp').hidden = false;
};

sound.on = store.get('sound', true);
$('sound').setAttribute('aria-pressed', sound.on);
new ResizeObserver(layout).observe(stage);
document.fonts?.ready.then(layout);
goHome();

if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
