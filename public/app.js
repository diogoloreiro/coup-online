import { COUP_CREST as RAW_CREST, SKINS as RAW_SKINS, RIVAL_PORTRAITS as RAW_RIVALS } from './assets.js';

// Convert base64 data URIs once at boot into lightweight Blob URLs so render() never re-parses hundreds of KB of base64!
function toBlobUrl(dataUri) {
  try {
    if (!dataUri || !dataUri.startsWith('data:') || typeof URL === 'undefined' || !URL.createObjectURL) return dataUri;
    const [head, b64] = dataUri.split(',');
    const mime = (head.match(/data:([^;]+)/) || [])[1] || 'image/png';
    const bin = atob(b64);
    const arr = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return URL.createObjectURL(new Blob([arr], { type: mime }));
  } catch { return dataUri; }
}
const COUP_CREST = toBlobUrl(RAW_CREST);
const RIVAL_PORTRAITS = Object.fromEntries(Object.entries(RAW_RIVALS).map(([k, v]) => [k, toBlobUrl(v)]));
const SKINS = Object.fromEntries(Object.entries(RAW_SKINS).map(([role, themes]) => [
  role,
  Object.fromEntries(Object.entries(themes).map(([tid, uri]) => [tid, toBlobUrl(uri)])),
]));

// ============================================================================
// CONSTANTS & METADATA (100% ANTI-SLOP, ZERO EMOJIS)
// ============================================================================
const ALL_ROLES = ['duke', 'assassin', 'captain', 'ambassador', 'contessa', 'inquisitor'];
const AVATARS = Object.keys(RIVAL_PORTRAITS);

const ROLE_META = {
  duke:       { name:'DUQUE',      short:'DUQ', hue:'#9b66d9', lip:'#5f3596', act:'Taxar +3 moedas',          blk:'Bloqueia Ajuda Externa' },
  assassin:   { name:'ASSASSINO',  short:'ASS', hue:'#fe5f55', lip:'#a62d26', act:'Pagar 3 e eliminar carta', blk:'Nenhuma' },
  captain:    { name:'CAPITÃO',    short:'CAP', hue:'#009dff', lip:'#005c99', act:'Extorquir +2 de um rival', blk:'Bloqueia Extorsão' },
  ambassador: { name:'EMBAIXADOR', short:'EMB', hue:'#38a86b', lip:'#216e43', act:'Trocar 2 cartas no monte', blk:'Bloqueia Extorsão' },
  contessa:   { name:'CONDESSA',   short:'CON', hue:'#f0b933', lip:'#997214', act:'Nenhuma ação ativa',       blk:'Bloqueia Assassino' },
  inquisitor: { name:'INQUISIDOR', short:'INQ', hue:'#22a8ba', lip:'#126c78', act:'Trocar 1 carta ou Espiar', blk:'Bloqueia Extorsão' },
};

const GAME_MODES = {
  classic: { id:'classic', name:'clássico',     title:'CORTE CLÁSSICA' },
  blitz:   { id:'blitz',   name:'duelo rápido', title:'DUELO RELÂMPAGO' },
  bluff:   { id:'bluff',   name:'só blefe',     title:'CORTE CEGA' },
};

const ARCH_LABEL = { bluffer:'BLEFADOR', skeptic:'CÉTICA', calculator:'CALCULISTA', aggressive:'AGRESSIVO', cold:'FRIO' };

const RIVAL_PASSIVES = {
  'BARÃO VEX':   { name:'BLEFE DOURADO', desc:'+1 moeda quando um blefe seu passa.' },
  'DONA NIRA':   { name:'OLHO CLÍNICO',  desc:'+1 moeda ao acertar um DUVIDO!.' },
  'MAGNUS IX':   { name:'COFRE PESSOAL', desc:'Começa com +1 moeda extra.' },
  'CORVO':       { name:'GOLPE LETAL',   desc:'Golpe custa -1 moeda (mín. 4).' },
  'CONDE SILAS': { name:'MÃO DE FERRO',  desc:'+1 moeda ao manter um bloqueio.' },
};

const SKIN_THEMES = [
  { id:'classic', name:'Marfim Real',    sub:'Clássico 16-bit' },
  { id:'noir',    name:'Edição Noturna', sub:'Salão escuro' },
  { id:'woodcut', name:'Xilogravura',    sub:'Tinta & pergaminho' },
  { id:'arcade',  name:'Cartucho Retrô', sub:'Paleta vibrante' },
];
const DECK_BACKS = [
  { id:'crimson',  name:'Carmim Real', color:'#8e1f27' },
  { id:'obsidian', name:'Obsidiana',   color:'#1c1f24' },
  { id:'royal',    name:'Azul Real',   color:'#1b4a7a' },
  { id:'emerald',  name:'Esmeralda',   color:'#17583e' },
];

const ICO = {
  coin:   `<svg class="ico-sm" viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.5" fill="#f0b933" stroke="#16100a" stroke-width="1.6"/><circle cx="8" cy="8" r="3.4" fill="none" stroke="#9a6b14" stroke-width="1.2"/></svg>`,
  gear:   `<svg class="ico-sm" viewBox="0 0 16 16"><path d="M6.8 1.5h2.4l.4 1.9 1.5.7 1.7-1 1.7 1.7-1 1.7.7 1.5 1.9.4v2.4l-1.9.4-.7 1.5 1 1.7-1.7 1.7-1.7-1-1.5.7-.4 1.9H6.8l-.4-1.9-1.5-.7-1.7 1-1.7-1.7 1-1.7-.7-1.5-1.9-.4V6.8l1.9-.4.7-1.5-1-1.7L3.2 1.5l1.7 1 1.5-.7z" fill="currentColor"/><circle cx="8" cy="8" r="2.6" fill="#1b1510"/></svg>`,
  book:   `<svg class="ico-sm" viewBox="0 0 16 16"><path d="M2.5 2.5h4.5c1 0 1.8.6 2 1.5.2-.9 1-1.5 2-1.5h2.5v10.5H11c-1 0-1.8.4-2 1-.2-.6-1-1-2-1H2.5z" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>`,
  bolt:   `<svg class="ico-sm" viewBox="0 0 16 16"><polygon points="9,1 3,9 7.8,9 6.6,15 13,7 8.2,7" fill="currentColor"/></svg>`,
  shield: `<svg class="ico-sm" viewBox="0 0 16 16"><path d="M8 1.5 13.5 3.6v4.3c0 3.4-2.3 5.7-5.5 6.8C4.8 13.6 2.5 11.3 2.5 7.9V3.6z" fill="currentColor"/></svg>`,
  close:  `<svg class="ico-sm" viewBox="0 0 16 16"><path d="M3.5 3.5 12.5 12.5M12.5 3.5 3.5 12.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  palette:`<svg class="ico-sm" viewBox="0 0 16 16"><path d="M8 2a6 6 0 1 0 0 12h1.5a1.5 1.5 0 0 0 0-3H9a1 1 0 0 1 0-2h3a2 2 0 0 0 2-2A5 5 0 0 0 8 2z" fill="currentColor"/></svg>`,
  crown:  `<svg class="ico-sm" viewBox="0 0 16 16"><path d="M2 12.5 3 5l3.2 2.8L8 3.5l1.8 4.3L13 5l1 7.5z" fill="currentColor"/></svg>`,
  play:   `<svg class="ico-sm" viewBox="0 0 16 16"><polygon points="4,2.5 13.5,8 4,13.5" fill="currentColor"/></svg>`,
  link:   `<svg class="ico-sm" viewBox="0 0 16 16"><path d="M6.5 9.5 9.5 6.5M5 11a2.5 2.5 0 0 1 0-3.5l1.5-1.5a2.5 2.5 0 0 1 3.5 0M11 5a2.5 2.5 0 0 1 0 3.5L9.5 10a2.5 2.5 0 0 1-3.5 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
};

const BRASS_CORNER_SVG = `<svg viewBox="0 0 36 36" fill="none"><path d="M2 34V6a4 4 0 0 1 4-4h28" stroke="#d79c3a" stroke-width="2.5"/><path d="M7 34V10a3 3 0 0 1 3-3h24" stroke="#d79c3a" stroke-opacity="0.45" stroke-width="1.2"/><rect x="4.5" y="4.5" width="5" height="5" fill="#f3cf76" stroke="#1b1510" stroke-width="1.2"/><circle cx="16" cy="5" r="1.4" fill="#d79c3a"/><circle cx="5" cy="16" r="1.4" fill="#d79c3a"/></svg>`;
const BRASS_CORNERS_HTML = `<div class="brass-corners" aria-hidden="true"><span class="bc bc-tl">${BRASS_CORNER_SVG}</span><span class="bc bc-tr">${BRASS_CORNER_SVG}</span><span class="bc bc-bl">${BRASS_CORNER_SVG}</span><span class="bc bc-br">${BRASS_CORNER_SVG}</span></div>`;
const FELT_MEDALLION_SVG = `<div class="felt-medallion" aria-hidden="true"><svg viewBox="0 0 240 240" fill="none"><circle cx="120" cy="120" r="112" stroke="#f0c45a" stroke-width="2"/><circle cx="120" cy="120" r="102" stroke="#f0c45a" stroke-width="1.2" stroke-dasharray="5 5"/><circle cx="120" cy="120" r="76" stroke="#f0c45a" stroke-width="1" stroke-opacity="0.6"/><polygon points="120,6 125,14 120,22 115,14" fill="#f0c45a"/><polygon points="120,218 125,226 120,234 115,226" fill="#f0c45a"/><polygon points="6,120 14,125 22,120 14,115" fill="#f0c45a"/><polygon points="218,120 226,125 234,120 226,115" fill="#f0c45a"/><path d="M92 128 L97 104 L110 116 L120 96 L130 116 L143 104 L148 128 Z" stroke="#f0c45a" stroke-width="2.2" fill="#f0c45a" fill-opacity="0.14"/><rect x="92" y="132" width="56" height="6" rx="2" fill="#f0c45a" fill-opacity="0.35"/></svg></div>`;
const WAX_SEAL_SVG = `<svg class="wax-seal-prop" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 3 C29 3 32 6 36 7 C40 8 43 12 43 17 C43 21 45 25 43 29 C41 33 41 38 37 40 C33 42 29 45 24 44 C19 45 15 42 11 40 C7 38 7 33 5 29 C3 25 5 21 5 17 C5 12 8 8 12 7 C16 6 19 3 24 3 Z" fill="#a8241d" stroke="#180a08" stroke-width="2.2"/><circle cx="24" cy="24" r="14" fill="#8b1b16" stroke="#e4a947" stroke-width="1.5" stroke-dasharray="2.5 2"/><path d="M16 28 L18 19 L22 23 L24 16 L26 23 L30 19 L32 28 Z" fill="#f3cf76" stroke="#3c0d0b" stroke-width="1"/><rect x="16" y="29.5" width="16" height="2.4" rx="1" fill="#f3cf76"/></svg>`;

// ============================================================================
// STORAGE & HELPERS
// ============================================================================
function loadJSON(k, fb) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch { return fb; } }
function saveJSON(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
function escHTML(s) { return String(s || '').replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m])); }
function vibe(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch {} }

const urlCode = (new URLSearchParams(location.search).get('sala') || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
const savedSess = loadJSON('coup_online_session_v1', null);
const savedProf = loadJSON('coup_online_profile_v1', { name: '', avatar: AVATARS[0] });
const savedAudio = loadJSON('coup_audio_v1', { sfxOn: true, musicOn: true, ambOn: true, sfxVol: 0.90, musicVol: 0.78 });
const savedSkins = loadJSON('coup_skins_v2', { skins: { duke:'classic', assassin:'classic', captain:'classic', ambassador:'classic', contessa:'classic', inquisitor:'classic' }, deckBack: 'crimson' });

const ui = {
  screen: 'home', // 'home' | 'lobby' | 'playing'
  connState: 'connecting', // 'connecting' | 'open' | 'closed'
  nameInput: savedProf.name || '',
  avatar: AVATARS.includes(savedProf.avatar) ? savedProf.avatar : AVATARS[0],
  joinCode: urlCode || (savedSess && savedSess.code) || '',
  youId: null,
  room: null,
  G: null,
  localDeadlineAt: null,
  localDeadlineTotalMs: 20000,
  targeting: null,
  coupTargetId: null,
  exchangeSel: [],
  justFlipped: {},
  rulesOpen: false,
  skinsOpen: false,
  optionsOpen: false,
  logOpen: false,
  skinRole: 'duke',
  crt: false,
  sfxOn: savedAudio.sfxOn !== false,
  musicOn: savedAudio.musicOn !== false,
  ambOn: savedAudio.ambOn !== false,
  sfxVol: Math.max(0.05, Math.min(1.5, Number(savedAudio.sfxVol) || 0.90)),
  musicVol: Math.max(0.05, Math.min(1.5, Number(savedAudio.musicVol) || 0.78)),
  skins: Object.assign({ duke:'classic', assassin:'classic', captain:'classic', ambassador:'classic', contessa:'classic', inquisitor:'classic' }, (savedSkins && typeof savedSkins.skins === 'object') ? savedSkins.skins : {}),
  deckBack: (savedSkins && savedSkins.deckBack) || 'crimson',
};

function portraitOf(role) {
  const sid = ui.skins[role] || 'classic';
  return (SKINS[role] && (SKINS[role][sid] || SKINS[role].classic)) || '';
}

let toastTimer = null;
function showToast(msg, isErr = false) {
  const layer = document.getElementById('toast-layer');
  if (!layer) return;
  clearTimeout(toastTimer);
  layer.innerHTML = `<div class="on-toast ${isErr ? 'err' : ''}">${escHTML(msg)}</div>`;
  toastTimer = setTimeout(() => { layer.innerHTML = ''; }, 3000);
}

function showBanner(title, sub, tone = 'gold') {
  const layer = document.getElementById('banner-layer');
  if (!layer) return;
  clearTimeout(layer._t);
  layer.innerHTML = `<div class="cut-banner cut-${tone}"><div class="cut-stripe"><div class="cut-title">${escHTML(title)}</div>${sub ? `<div class="cut-sub">${escHTML(sub)}</div>` : ''}</div></div>`;
  layer._t = setTimeout(() => { layer.innerHTML = ''; }, 1850);
}

function shake(big = false) {
  const el = document.getElementById('app');
  if (!el) return;
  el.classList.remove('shake-sm', 'shake-lg');
  void el.offsetWidth;
  el.classList.add(big ? 'shake-lg' : 'shake-sm');
}

// ============================================================================
// BOOSTED 6/8 JAZZ-NOIR PROCEDURAL WEB AUDIO ENGINE
// ============================================================================
const audio = {
  ctx: null, master: null, sfxBus: null, musicBus: null, ambBus: null, revSend: null, ambNode: null,
  sfxOn: ui.sfxOn, musicOn: ui.musicOn, ambOn: ui.ambOn, sfxVol: ui.sfxVol, musicVol: ui.musicVol,
  musicTimer: null, step: 0, tense: false, mood: 'menu', lastVoice: 0,
  getCtx() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      const ctx = new AC(); this.ctx = ctx;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -10; comp.knee.value = 14; comp.ratio.value = 4.5;
      comp.attack.value = 0.003; comp.release.value = 0.14;
      comp.connect(ctx.destination); this.master = comp;
      this.sfxBus = ctx.createGain(); this.sfxBus.gain.value = this.sfxVol * 1.55; this.sfxBus.connect(comp);
      this.musicBus = ctx.createGain(); this.musicBus.gain.value = this.musicVol * 1.85; this.musicBus.connect(comp);
      this.ambBus = ctx.createGain(); this.ambBus.gain.value = this.ambOn ? 0.55 : 0.0001; this.ambBus.connect(comp);
      const d1 = ctx.createDelay(0.5), fb = ctx.createGain(), lp = ctx.createBiquadFilter(), wet = ctx.createGain();
      d1.delayTime.value = 0.155; fb.gain.value = 0.28; lp.type = 'lowpass'; lp.frequency.value = 1850; wet.gain.value = 0.24;
      d1.connect(lp); lp.connect(fb); fb.connect(d1); lp.connect(wet); wet.connect(comp);
      this.revSend = d1;
    }
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    this.syncLevels(); this.ensureAmbience();
    return this.ctx;
  },
  syncLevels() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    this.sfxBus.gain.setTargetAtTime(this.sfxOn ? this.sfxVol * 1.55 : 0.0001, now, 0.03);
    this.musicBus.gain.setTargetAtTime(this.musicOn ? this.musicVol * 1.85 : 0.0001, now, 0.08);
    this.ambBus.gain.setTargetAtTime(this.ambOn && (this.musicOn || this.sfxOn) ? 0.55 : 0.0001, now, 0.16);
  },
  ensureAmbience() {
    if (!this.ctx || this.ambNode) return;
    const ctx = this.ctx, len = ctx.sampleRate * 3, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) { last = (last + 0.025 * (Math.random() * 2 - 1)) / 1.025; d[i] = last * 2.2; }
    const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 340; bp.Q.value = 0.7;
    const g = ctx.createGain(); g.gain.value = 0.095;
    src.connect(bp); bp.connect(g); g.connect(this.ambBus); src.start();
    this.ambNode = src;
  },
  tone(freq, dur, type = 'triangle', vol = 0.12, delay = 0, slideTo = null, opts = {}) {
    const isMusic = Boolean(opts && opts.music);
    if (!isMusic && !this.sfxOn) return;
    if (isMusic && !this.musicOn) return;
    const ctx = this.getCtx(); if (!ctx) return;
    const now = ctx.currentTime + delay, osc = ctx.createOscillator(), g = ctx.createGain();
    osc.type = type; osc.frequency.setValueAtTime(Math.max(20, freq), now);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), now + dur);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(vol, now + ((opts && opts.atk) || 0.012));
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    let chain = osc;
    if (opts && opts.lp) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(opts.lp, now); chain.connect(f); chain = f; }
    chain.connect(g); g.connect(isMusic ? this.musicBus : this.sfxBus);
    if (opts && opts.rev && this.revSend) g.connect(this.revSend);
    osc.start(now); osc.stop(now + dur + 0.04);
  },
  noise(dur, vol = 0.08, delay = 0, freq = 1100, fType = 'highpass', q = 1, slideFreq = null, isMusic = false) {
    if (!isMusic && !this.sfxOn) return;
    if (isMusic && !this.musicOn) return;
    const ctx = this.getCtx(); if (!ctx) return;
    const now = ctx.currentTime + delay, len = Math.max(64, Math.floor(ctx.sampleRate * dur));
    const buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource(); src.buffer = buf;
    const f = ctx.createBiquadFilter(); f.type = fType; f.frequency.setValueAtTime(freq, now); f.Q.value = q;
    if (slideFreq) f.frequency.exponentialRampToValueAtTime(Math.max(60, slideFreq), now + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now); g.gain.linearRampToValueAtTime(vol, now + Math.min(0.012, dur * 0.25));
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    src.connect(f); f.connect(g); g.connect(isMusic ? this.musicBus : this.sfxBus); src.start(now);
  },
  startMusic() {
    if (this.musicTimer) return;
    const menuCh  = [[146.83,220,261.63,329.63],[130.81,196,246.94,293.66],[116.54,174.61,220,293.66],[110,164.81,207.65,261.63]];
    const tableCh = [[146.83,220,261.63,329.63],[196,246.94,293.66,349.23],[116.54,174.61,220,293.66],[110,164.81,207.65,261.63]];
    const tenseCh = [[110,155.56,207.65,246.94],[103.83,146.83,196,233.08],[116.54,164.81,207.65,261.63],[110,146.83,196,246.94]];
    const tableMel = [587.33,0,659.25,698.46,659.25,523.25,440,0,523.25,587.33,0,523.25];
    const menuMel  = [440,0,523.25,587.33,0,523.25,392,0,440,523.25,0,415.30];
    const tenseMel = [440,466.16,0,415.30,440,0,349.23,392,0,415.30,392,329.63];
    this.musicTimer = setInterval(() => {
      if (!this.musicOn || !this.ctx || this.ctx.state !== 'running') return;
      const isMenu = this.mood === 'menu', seq = this.tense ? tenseCh : isMenu ? menuCh : tableCh;
      const bar = Math.floor(this.step / 6), ch = seq[bar % seq.length], b = this.step % 6;
      const mNote = (this.tense ? tenseMel : isMenu ? menuMel : tableMel)[this.step % 12];
      if (b === 0) {
        this.tone(ch[0]*0.5, 0.92, 'sine', this.tense?0.16:0.135, 0, ch[0]*0.495, { music:true, lp:480, atk:0.012 });
        this.tone(ch[0], 0.52, 'triangle', 0.068, 0, null, { music:true, lp:720 });
        ch.forEach((f, i) => this.tone(f, 1.15, 'triangle', isMenu?0.052:0.048, i*0.024, null, { music:true, lp:1850, rev:true, atk:0.02 }));
        this.tone(92, 0.12, 'sine', 0.11, 0, 42, { music:true, lp:180, atk:0.004 });
      } else if (b === 2) {
        this.tone(ch[1], 0.34, 'triangle', 0.036, 0, null, { music:true, lp:1600, rev:true });
        this.noise(0.042, 0.028, 0, 5200, 'highpass', 1, null, true);
      } else if (b === 3) {
        this.tone(ch[1]*0.5, 0.62, 'sine', 0.115, 0, null, { music:true, lp:480 });
        this.noise(0.085, this.tense?0.056:0.046, 0, 2500, 'bandpass', 1.1, null, true);
      } else if (b === 5) {
        this.tone(ch[2]*0.5, 0.32, 'triangle', 0.075, 0, null, { music:true, lp:640 });
        this.noise(0.045, 0.032, 0, 5400, 'highpass', 1, null, true);
      }
      if (mNote > 0 && (this.tense || bar % 2 === 0 || b === 0 || b === 3)) {
        this.tone(mNote, 0.48, 'triangle', 0.055, 0.01, null, { music:true, lp:2400, rev:true });
      }
      if (this.tense && (b === 0 || b === 1)) this.tone(66, 0.24, 'sine', b===0?0.16:0.10, 0, 38, { music:true, lp:190 });
      this.step++;
    }, 315);
  },
  click() { this.tone(290, 0.042, 'triangle', 0.085, 0, 145, { lp: 1800, atk: 0.003 }); this.noise(0.024, 0.042, 0, 1900, 'bandpass', 1.6); },
  shuffle() { for (let i = 0; i < 6; i++) { this.noise(0.032, 0.055, i*0.042, 1600+i*160, 'bandpass', 2, 900); this.tone(180+i*24, 0.028, 'triangle', 0.03, i*0.042, 120); } },
  deal(n = 3) { for (let i = 0; i < Math.min(6, n); i++) { this.noise(0.065, 0.06, i*0.085, 1400, 'bandpass', 1.5, 2900); } },
  slam() { this.tone(125, 0.11, 'sine', 0.17, 0, 48, { lp: 380, atk: 0.004 }); this.noise(0.075, 0.11, 0, 820, 'bandpass', 1.1, 420); },
  flip() { this.noise(0.065, 0.085, 0, 1900, 'bandpass', 1.7, 3600); this.tone(320, 0.055, 'triangle', 0.055, 0.015, 540, { lp: 2200 }); },
  pass() { this.tone(175, 0.055, 'triangle', 0.09, 0, 92, { lp: 650 }); this.tone(195, 0.055, 'triangle', 0.075, 0.095, 102, { lp: 700 }); },
  yourTurn() { this.tone(523.25, 0.16, 'triangle', 0.09, 0, null, { lp: 2200, rev: true }); this.tone(659.25, 0.24, 'sine', 0.08, 0.085, null, { rev: true }); },
  coins(n = 1) { for (let i = 0; i < Math.min(5, n); i++) { const b = 1174.66 * Math.pow(1.06, i); this.tone(b, 0.13, 'sine', 0.085, i*0.07, b*1.015, { rev: true }); } },
  roleCast(role) {
    if (role === 'duke') { this.tone(293.66, 0.16, 'sawtooth', 0.065, 0, null, { lp:1100, rev:true }); this.tone(440, 0.24, 'sawtooth', 0.07, 0.08, null, { lp:1350, rev:true }); }
    else if (role === 'assassin') { this.noise(0.22, 0.095, 0, 1800, 'bandpass', 5.5, 5200); }
    else if (role === 'captain') { this.tone(587.33, 0.24, 'triangle', 0.075, 0, null, { rev:true }); }
    else if (role === 'contessa') { [523.25,659.25,783.99].forEach((n,i)=>this.tone(n,0.18,'sine',0.055,i*0.04,null,{rev:true})); }
    else { this.tone(740, 0.24, 'sine', 0.06, 0, 748, { rev:true }); }
  },
  botVoice(arch = 'cold') {
    const now = performance.now(); if (now - this.lastVoice < 280) return; this.lastVoice = now;
    this.tone(arch === 'aggressive' ? 195 : arch === 'skeptic' ? 470 : 340, 0.065, 'triangle', 0.055, 0, 390, { lp: 1200 });
  },
  challenge() { vibe([45,30,55]); this.slam(); this.tone(110, 0.32, 'sawtooth', 0.15, 0.02, 58, { lp: 650, rev: true }); this.tone(495, 0.26, 'sawtooth', 0.11, 0.12, 659.25, { lp: 2100, rev: true }); },
  bluff() { vibe([30,25,60]); this.tone(440, 0.14, 'triangle', 0.1, 0, 659.25, { rev: true }); this.tone(880, 0.3, 'triangle', 0.12, 0.12, null, { rev: true }); },
  truth() { vibe([50]); this.tone(146.83, 0.28, 'sawtooth', 0.1, 0, null, { lp: 780, rev: true }); this.tone(293.66, 0.38, 'triangle', 0.11, 0.1, null, { rev: true }); },
  block() { vibe([35]); this.tone(420, 0.16, 'triangle', 0.11, 0, 310, { lp: 2200, rev: true }); this.tone(840, 0.22, 'sine', 0.085, 0.015, 760, { rev: true }); },
  spy() { this.tone(659.25, 0.18, 'sine', 0.09, 0, 880, { rev: true }); },
  coup() { vibe([75,35,110]); this.tone(96, 0.48, 'sawtooth', 0.22, 0, 30, { lp: 520, rev: true }); this.noise(0.36, 0.18, 0, 480, 'bandpass', 0.8, 160); },
  miss() { this.tone(311.13, 0.16, 'sawtooth', 0.09, 0, 246.94, { lp: 900, rev: true }); this.tone(233.08, 0.35, 'sawtooth', 0.095, 0.18, 168, { lp: 720, rev: true }); },
  joker() { [440,554.37,659.25,880].forEach((n,i)=>this.tone(n,0.2,'triangle',0.065,i*0.05,null,{lp:2400,rev:true})); },
  duel() { vibe([60,40,90]); this.tone(73.42, 0.7, 'sawtooth', 0.14, 0, 55, { lp: 420, rev: true }); },
  elim() { vibe([90,50,120]); this.tone(164.81, 0.55, 'sawtooth', 0.12, 0, 110, { lp: 640, rev: true }); this.tone(329.63, 0.6, 'sine', 0.09, 0.02, 324, { rev: true }); },
  win() { vibe([40,30,40,30,90]); [523.25,659.25,783.99,1046.5,1318.5].forEach((n,i)=>this.tone(n,0.32,'triangle',0.11,i*0.085,null,{lp:2800,rev:true})); },
};

const wakeAudio = () => {
  if (!ui.musicOn && !ui.ambOn && !ui.sfxOn) return;
  const c = audio.getCtx();
  if (c && c.state === 'suspended') c.resume().catch(() => {});
  if (ui.musicOn) audio.startMusic();
};
window.addEventListener('pointerdown', wakeAudio, { passive: true });
window.addEventListener('keydown', wakeAudio, { passive: true });

// ============================================================================
// FX CANVAS (MOTES, BEAMS, COINS, SPARKS, CONFETTI) & WEBGL SHADER
// ============================================================================
const fxP = [], fxC = [], fxB = [];
function anchorOf(id) {
  const el = id === 'treasury'
    ? document.getElementById('treasury-anchor')
    : (document.querySelector(`[data-seat="${id}"]`) || document.querySelector(`[data-coin="${id}"]`));
  if (!el) return { x: window.innerWidth * 0.58, y: window.innerHeight * 0.5 };
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
}
function spawnBurst(col = '#f0b933', n = 28) {
  const cx = window.innerWidth * 0.58, cy = window.innerHeight * 0.45;
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, s = 80 + Math.random() * 240;
    fxP.push({ x: cx, y: cy, vx: Math.cos(a)*s, vy: Math.sin(a)*s - 60, sz: 3 + Math.random()*4, col, life: 0, max: 0.65 + Math.random()*0.3, g: 460, kind: 's' });
  }
}
function spawnConfetti() {
  const cols = ['#f0b933', '#fe5f55', '#009dff', '#38a86b', '#f4efe2'];
  for (let i = 0; i < 80; i++) {
    fxP.push({ x: Math.random()*window.innerWidth, y: -20 - Math.random()*120, vx: (Math.random()-0.5)*130, vy: 90 + Math.random()*180, sz: 6 + Math.random()*4, col: cols[i%cols.length], life: 0, max: 2.3 + Math.random()*1.1, g: 140, kind: 'c' });
  }
}
function spawnBeam(fromId, toId, col = '#e2452b') {
  const s = anchorOf(fromId), t = anchorOf(toId);
  fxB.push({ sx: s.x, sy: s.y, tx: t.x, ty: t.y, cx: (s.x+t.x)/2, cy: Math.min(s.y,t.y) - 65, col, life: 0, max: 0.72 });
}
function spawnCoins(fromId, toId, n = 1) {
  const s = anchorOf(fromId), t = anchorOf(toId);
  for (let i = 0; i < Math.min(5, n); i++) {
    fxC.push({ sx: s.x, sy: s.y, tx: t.x, ty: t.y, cx: (s.x+t.x)/2 + (Math.random()-0.5)*80, cy: Math.min(s.y,t.y)-70, t: -i*0.14, dur: 0.55 });
  }
}

(function initFx() {
  const c = document.getElementById('fx-canvas'), ctx = c.getContext('2d');
  const motes = Array.from({ length: 18 }, () => ({ x: Math.random(), y: Math.random(), vx: (Math.random()-0.5)*0.012, vy: -0.006-Math.random()*0.013, sz: 1.2+Math.random()*1.8, ph: Math.random()*6.28, a: 0.09+Math.random()*0.15 }));
  const resize = () => { c.width = window.innerWidth; c.height = window.innerHeight; };
  resize(); window.addEventListener('resize', resize);
  let last = performance.now();
  const loop = (ts) => {
    requestAnimationFrame(loop);
    if (document.hidden) { last = ts; return; }
    const dt = Math.min(0.05, (ts - last) / 1000); last = ts;
    ctx.clearRect(0, 0, c.width, c.height);
    for (const m of motes) {
      m.x += m.vx*dt; m.y += m.vy*dt; m.ph += dt*1.4;
      if (m.y < -0.02) { m.y = 1.02; m.x = Math.random(); }
      if (m.x < -0.02) m.x = 1.02; else if (m.x > 1.02) m.x = -0.02;
      ctx.save(); ctx.globalAlpha = m.a * (0.55 + 0.45*Math.sin(m.ph)); ctx.fillStyle = '#f3d27c';
      ctx.fillRect(m.x*c.width, m.y*c.height, m.sz, m.sz); ctx.restore();
    }
    for (let i = fxB.length - 1; i >= 0; i--) {
      const bm = fxB[i]; bm.life += dt; if (bm.life >= bm.max) { fxB.splice(i, 1); continue; }
      const p = bm.life / bm.max, head = Math.min(1, p * 2.2), alpha = p < 0.65 ? 1 : (1 - p) / 0.35;
      ctx.save(); ctx.globalAlpha = Math.max(0, alpha); ctx.lineCap = 'round';
      ctx.beginPath();
      for (let k = 0; k <= 18; k++) {
        const u = (k / 18) * head, o = 1 - u;
        const x = o*o*bm.sx + 2*o*u*bm.cx + u*u*bm.tx, y = o*o*bm.sy + 2*o*u*bm.cy + u*u*bm.ty;
        if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.lineWidth = 7; ctx.strokeStyle = '#120d09'; ctx.stroke();
      ctx.lineWidth = 3.5; ctx.strokeStyle = bm.col; ctx.stroke();
      ctx.restore();
    }
    for (let i = fxC.length - 1; i >= 0; i--) {
      const co = fxC[i]; co.t += dt / co.dur;
      if (co.t < 0) continue;
      if (co.t >= 1) { fxC.splice(i, 1); continue; }
      const u = 1 - co.t, x = u*u*co.sx + 2*u*co.t*co.cx + co.t*co.t*co.tx, y = u*u*co.sy + 2*u*co.t*co.cy + co.t*co.t*co.ty;
      ctx.save(); ctx.translate(x, y); ctx.beginPath(); ctx.arc(0, 0, 9, 0, Math.PI*2);
      ctx.fillStyle = '#f0b933'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = '#120d09'; ctx.stroke(); ctx.restore();
    }
    for (let i = fxP.length - 1; i >= 0; i--) {
      const p = fxP[i]; p.life += dt; if (p.life >= p.max) { fxP.splice(i, 1); continue; }
      p.vy += p.g*dt; p.x += p.vx*dt; p.y += p.vy*dt;
      ctx.save(); ctx.globalAlpha = Math.max(0, 1 - p.life/p.max); ctx.fillStyle = p.col;
      ctx.fillRect(p.x - p.sz/2, p.y - p.sz/2, p.sz, p.kind==='c'?p.sz*0.65:p.sz); ctx.restore();
    }
  };
  requestAnimationFrame(loop);
})();

let bgMood = 'menu';
const MOODS = {
  menu:    { c1:[0.26,0.08,0.09], c2:[0.06,0.16,0.11], c3:[0.05,0.04,0.03], spd:0.24 },
  normal:  { c1:[0.16,0.45,0.32], c2:[0.11,0.33,0.24], c3:[0.07,0.21,0.16], spd:0.28 },
  tension: { c1:[0.58,0.15,0.19], c2:[0.32,0.09,0.13], c3:[0.14,0.05,0.07], spd:0.95 },
  victory: { c1:[0.68,0.52,0.16], c2:[0.14,0.44,0.30], c3:[0.08,0.22,0.16], spd:0.62 },
};
(function initShader() {
  const canvas = document.getElementById('bg-canvas');
  const gl = canvas.getContext('webgl', { antialias:false, powerPreference:'low-power' });
  if (!gl) { canvas.style.background = '#1c5840'; return; }
  const vs = `attribute vec2 a_pos; void main(){ gl_Position=vec4(a_pos,0.0,1.0); }`;
  const fs = `precision mediump float; uniform float u_time; uniform vec2 u_res; uniform vec3 u_c1; uniform vec3 u_c2; uniform vec3 u_c3;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    void main(){
      float px = max(1.0, min(u_res.x, u_res.y) / 220.0);
      vec2 fc = floor(gl_FragCoord.xy / px) * px;
      vec2 uv = (fc - 0.5 * u_res) / min(u_res.x, u_res.y);
      float len = length(uv), t = u_time;
      float ang = atan(uv.y, uv.x) + (1.05 - 0.45 * len) * sin(t * 0.28) + t * 0.16;
      vec2 q = vec2(cos(ang), sin(ang)) * len * 2.8;
      for (int i = 0; i < 4; i++) q += vec2(cos(q.y * 1.35 + t * 0.45 + float(i) * 1.3), sin(q.x * 1.35 - t * 0.4 + float(i) * 1.7)) * 0.42;
      float b1 = smoothstep(0.20, 0.80, 0.5 + 0.5 * sin(length(q) * 1.9 - t * 0.65));
      float b2 = smoothstep(0.55, 0.95, 0.5 + 0.5 * cos(q.y * 1.7 + q.x * 1.1 + t * 0.5));
      vec3 col = mix(mix(u_c3, u_c2, b1), u_c1, b2 * 0.58);
      float weave = sin((gl_FragCoord.x + gl_FragCoord.y) * 1.45) * sin((gl_FragCoord.x - gl_FragCoord.y) * 1.45);
      col += vec3(weave * 0.016 + (hash(floor(gl_FragCoord.xy * 0.65)) - 0.5) * 0.036);
      float lamp = smoothstep(1.22, 0.08, length(uv - vec2(0.06, -0.06)));
      col *= (0.50 + 0.56 * lamp);
      col += vec3(0.048, 0.032, 0.008) * (lamp * lamp);
      gl_FragColor = vec4(col, 1.0);
    }`;
  const compile = (t, s) => { const sh = gl.createShader(t); gl.shaderSource(sh, s); gl.compileShader(sh); return sh; };
  const prog = gl.createProgram();
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, vs)); gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(prog); gl.useProgram(prog);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'a_pos'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const uT = gl.getUniformLocation(prog, 'u_time'), uR = gl.getUniformLocation(prog, 'u_res');
  const u1 = gl.getUniformLocation(prog, 'u_c1'), u2 = gl.getUniformLocation(prog, 'u_c2'), u3 = gl.getUniformLocation(prog, 'u_c3');
  // Half-res internal buffer: shader is already quantized to 220px, saving 75% GPU fill-rate with identical sharpness!
  const resize = () => {
    canvas.width = Math.max(240, Math.floor(window.innerWidth * 0.5));
    canvas.height = Math.max(240, Math.floor(window.innerHeight * 0.5));
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  resize(); window.addEventListener('resize', resize);
  const cur = { c1:[...MOODS.menu.c1], c2:[...MOODS.menu.c2], c3:[...MOODS.menu.c3], spd:0.24 };
  let sim = 0, last = performance.now();
  const frame = (ts) => {
    requestAnimationFrame(frame);
    if (document.hidden) { last = ts; return; }
    const dt = Math.min(0.05, (ts - last) / 1000); last = ts;
    const tgt = MOODS[bgMood] || MOODS.menu, k = 1 - Math.exp(-dt * 2.5);
    for (let i = 0; i < 3; i++) { cur.c1[i]+=(tgt.c1[i]-cur.c1[i])*k; cur.c2[i]+=(tgt.c2[i]-cur.c2[i])*k; cur.c3[i]+=(tgt.c3[i]-cur.c3[i])*k; }
    cur.spd += (tgt.spd - cur.spd) * k; sim += dt * cur.spd;
    gl.uniform1f(uT, sim); gl.uniform2f(uR, canvas.width, canvas.height);
    gl.uniform3fv(u1, cur.c1); gl.uniform3fv(u2, cur.c2); gl.uniform3fv(u3, cur.c3);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
  };
  requestAnimationFrame(frame);
})();

// ============================================================================
// WEBSOCKET CLIENT WITH KEEPALIVE, ZOMBIE-SOCKET RECOVERY & AUTO-RECONNECT
// ============================================================================
let ws = null;
let reconTimer = null;
let pingTimer = null;
let pongWatch = null;
let deadlineTick = null;
let reconAttempts = 0;

function wsURL() {
  const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
  return `${proto}//${location.host}/ws`;
}

function send(obj) {
  if (ws && ws.readyState === 1) {
    try { ws.send(JSON.stringify(obj)); return true; } catch {}
  }
  showToast('Reconectando ao servidor...', true);
  if (!ws || ws.readyState > 1) connectWS();
  return false;
}

function startKeepalive() {
  clearInterval(pingTimer);
  clearTimeout(pongWatch);
  pingTimer = setInterval(() => {
    if (!ws || ws.readyState !== 1) return;
    try { ws.send('{"type":"ping"}'); } catch { return; }
    clearTimeout(pongWatch);
    pongWatch = setTimeout(() => {
      // Half-open zombie socket (4G drop or proxy stall) -> force clean reconnect!
      if (ws && ws.readyState === 1) {
        try { ws.close(4002, 'Ping timeout'); } catch {}
      }
    }, 6000);
  }, 15000);
}

function connectWS() {
  if (ws && (ws.readyState === 0 || ws.readyState === 1)) return;
  clearTimeout(reconTimer);
  ui.connState = 'connecting';
  const sock = new WebSocket(wsURL());
  ws = sock;
  sock.onopen = () => {
    if (ws !== sock) { try { sock.close(); } catch {} return; }
    reconAttempts = 0;
    ui.connState = 'open';
    startKeepalive();
    const sess = loadJSON('coup_online_session_v1', null);
    if (sess && sess.code && sess.token && (!urlCode || urlCode === sess.code)) {
      send({ type: 'join_room', code: sess.code, token: sess.token, name: ui.nameInput || 'JOGADOR', avatar: ui.avatar });
    }
    if (ui.screen !== 'playing') render();
  };
  sock.onmessage = (ev) => {
    if (ws !== sock) return;
    clearTimeout(pongWatch);
    let msg; try { msg = JSON.parse(ev.data); } catch { return; }
    if (msg.type === 'pong') return;
    if (msg.type === 'error') {
      if (msg.msg && msg.msg.includes('não encontrada')) localStorage.removeItem('coup_online_session_v1');
      showToast(msg.msg, true);
      return;
    }
    if (msg.type === 'joined') {
      ui.youId = msg.youId;
      saveJSON('coup_online_session_v1', { code: msg.code, token: msg.token });
      if (msg.reconnected) showToast(`Reconectado à sala ${msg.code}!`);
      return;
    }
    if (msg.type === 'left') {
      localStorage.removeItem('coup_online_session_v1');
      ui.room = null; ui.G = null; ui.localDeadlineAt = null; ui.screen = 'home'; ui.targeting = null; ui.coupTargetId = null;
      render();
      return;
    }
    if (msg.type === 'state') {
      ui.room = msg.room;
      ui.youId = msg.youId;
      ui.G = msg.game;
      ui.localDeadlineAt = (typeof msg.room.deadlineInMs === 'number' && msg.room.deadlineInMs > 0)
        ? (Date.now() + msg.room.deadlineInMs)
        : null;
      ui.localDeadlineTotalMs = msg.room.deadlineTotalMs || ((msg.room.config.timerSec || 20) * 1000);
      ui.screen = msg.room.status === 'playing' && msg.game ? 'playing' : 'lobby';
      if (!ui.G || ui.G.phase !== 'ACTION_SELECT') { ui.targeting = null; ui.coupTargetId = null; }
      if (!ui.G || ui.G.phase !== 'AMBASSADOR_EXCHANGE') ui.exchangeSel = [];
      syncMood();
      render();
      startDeadlineBar();
      if (Array.isArray(msg.events)) handleEvents(msg.events);
    }
  };
  sock.onclose = () => {
    if (ws !== sock) return;
    ws = null;
    clearInterval(pingTimer);
    clearTimeout(pongWatch);
    ui.connState = 'closed';
    if (ui.screen !== 'playing') render();
    else showToast('Conexão oscilou — reconectando...', true);
    const delay = Math.min(3500, 900 + reconAttempts * 600);
    reconAttempts++;
    reconTimer = setTimeout(connectWS, delay);
  };
}

// Instant recovery when returning from background tab / WhatsApp or regaining 4G/Wi-Fi
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible') return;
  if (!ws || ws.readyState > 1) { connectWS(); return; }
  if (ws.readyState === 1) {
    try { ws.send('{"type":"ping"}'); } catch { connectWS(); return; }
    clearTimeout(pongWatch);
    pongWatch = setTimeout(() => { if (ws && ws.readyState === 1) { try { ws.close(4002, 'Wake timeout'); } catch {} } }, 4000);
  }
});
window.addEventListener('online', () => { if (!ws || ws.readyState > 1) connectWS(); });

function handleEvents(events) {
  for (const e of events) {
    if (e.type === 'sfx') {
      if (e.name === 'roleCast') audio.roleCast(e.role);
      else if (e.name === 'botVoice') audio.botVoice(e.arch);
      else if (e.name === 'coins') audio.coins(e.count || 1);
      else if (e.name === 'deal') audio.deal(e.count || 3);
      else if (typeof audio[e.name] === 'function') audio[e.name]();
    } else if (e.type === 'yourTurn' && e.playerId === ui.youId) {
      audio.yourTurn();
    } else if (e.type === 'beam') {
      spawnBeam(e.fromId, e.toId, e.color);
    } else if (e.type === 'coins') {
      spawnCoins(e.fromId, e.toId, e.count || 1);
    } else if (e.type === 'banner') {
      showBanner(e.title, e.sub, e.tone || 'gold');
    } else if (e.type === 'shake') {
      shake(Boolean(e.big));
    } else if (e.type === 'burst') {
      spawnBurst(e.color || '#f0b933', e.count || 28);
    } else if (e.type === 'confetti') {
      spawnConfetti();
    } else if (e.type === 'flip') {
      ui.justFlipped[e.cardId] = true;
      setTimeout(() => { delete ui.justFlipped[e.cardId]; }, 750);
    }
  }
}

function startDeadlineBar() {
  clearInterval(deadlineTick);
  if (!ui.localDeadlineAt || ui.screen !== 'playing') return;
  const totalMs = Math.max(1000, ui.localDeadlineTotalMs || 20000);
  const update = () => {
    const fill = document.getElementById('timer-fill');
    if (!fill || !ui.localDeadlineAt) { clearInterval(deadlineTick); return; }
    const rem = Math.max(0, ui.localDeadlineAt - Date.now());
    fill.style.width = Math.min(100, (rem / totalMs) * 100) + '%';
  };
  update();
  deadlineTick = setInterval(update, 100);
}

function syncMood() {
  if (ui.screen !== 'playing' || !ui.G) { bgMood = 'menu'; audio.mood = 'menu'; audio.tense = false; return; }
  const G = ui.G;
  if (G.phase === 'GAME_OVER') { bgMood = G.winnerId === ui.youId ? 'victory' : 'tension'; audio.tense = false; return; }
  const tense = ['ACTION_CHALLENGE', 'BLOCK_WINDOW', 'BLOCK_CHALLENGE', 'REVEAL_SHOWDOWN', 'COUP_SHOWDOWN'].includes(G.phase) || G.duel;
  bgMood = tense ? 'tension' : 'normal';
  audio.mood = 'table'; audio.tense = tense;
}

// ============================================================================
// UI HELPERS & RENDERERS
// ============================================================================
function copiesPreview(totalP) {
  if (totalP <= 2) return 2;
  if (totalP <= 5) return 3;
  if (totalP <= 8) return 4;
  return 5;
}
function coupCostLocal(G, actor = null) {
  let c = G.mode === 'blitz' ? 5 : 7;
  if (G.joker && G.joker.id === 'cheapCoup') c -= 1;
  if (G.rivalPassives && actor && actor.isBot && actor.name === 'CORVO') c -= 1;
  return Math.max(4, c);
}
function assCostLocal(G) { return (G.joker && G.joker.id === 'cheapAss') ? 2 : 3; }
function taxGainLocal(G) { return (G.joker && G.joker.id === 'richDuke') ? 4 : 3; }
function mandatoryAt(G) { return G.mode === 'blitz' ? 8 : 10; }
function actMetaLocal(G, type) {
  const blkSteal = G.useInquisitor ? ['captain', 'inquisitor'] : ['captain', 'ambassador'];
  return {
    income:      { label:'Renda',      costTag:'+1',                  cost:0,                 target:false, role:null,         blockBy:[],           bg:'#48565d', lip:'#2a3236' },
    foreign_aid: { label:'Ajuda',      costTag:'+2',                  cost:0,                 target:false, role:null,         blockBy:['duke'],     bg:'#48565d', lip:'#2a3236' },
    coup:        { label:'Golpe',      costTag:`-${coupCostLocal(G)}`,cost:coupCostLocal(G),  target:true,  role:null,         blockBy:[],           bg:'#f0b933', lip:'#997214' },
    tax:         { label:'Duque',      costTag:`+${taxGainLocal(G)}`, cost:0,                 target:false, role:'duke',       blockBy:[],           bg:'#9b66d9', lip:'#5f3596' },
    assassinate: { label:'Assassino',  costTag:`-${assCostLocal(G)}`, cost:assCostLocal(G),   target:true,  role:'assassin',   blockBy:['contessa'], bg:'#fe5f55', lip:'#a62d26' },
    steal:       { label:'Capitão',    costTag:'+2',                  cost:0,                 target:true,  role:'captain',    blockBy:blkSteal,     bg:'#009dff', lip:'#005c99' },
    exchange:    G.useInquisitor
      ? { label:'Inquisidor', costTag:'Troca 1', cost:0, target:false, role:'inquisitor', blockBy:[], bg:'#22a8ba', lip:'#126c78' }
      : { label:'Embaixador', costTag:'Troca 2', cost:0, target:false, role:'ambassador', blockBy:[], bg:'#38a86b', lip:'#216e43' },
    investigate: { label:'Inquisidor', costTag:'Espiar',              cost:0,                 target:true,  role:'inquisitor', blockBy:[],           bg:'#22a8ba', lip:'#126c78' },
  }[type];
}

function cardHTML({ role, faceDown = false, dead = false, size = 'md', interactive = false, selected = false, lit = false, flip = false, attr = '' }) {
  const m = role ? ROLE_META[role] : null;
  const cls = ['play-card', `sz-${size}`, dead ? 'is-dead' : '', interactive ? 'can-click' : '', selected ? 'is-sel' : '', lit ? 'is-lit' : '', flip ? 'do-flip' : ''].filter(Boolean).join(' ');
  const body = (faceDown || !m)
    ? `<div class="card-back-art"><div class="card-back-seal"><span>C</span></div></div>`
    : `<div class="card-art-box" style="--c-hue:${m.hue}"><img src="${portraitOf(role)}" alt="${m.name}" draggable="false" /><div class="card-nameplate">${m.name}</div></div>`;
  return `<div class="${cls}" ${attr}>${body}${dead ? `<div class="card-dead-tag"><span>FORA</span></div>` : ''}</div>`;
}

function coinTowerHTML(n, max = 8) {
  let h = '';
  for (let i = 0; i < Math.max(0, Math.min(max, n)); i++) h += `<div class="coin-disc" style="bottom:${i * 5}px"></div>`;
  return h;
}

function renderModals() {
  let html = '';
  if (ui.skinsOpen) {
    html += `<div class="modal-scrim" data-close-modal="1"><div class="ml-modal" onclick="event.stopPropagation()">
      <div class="ml-modal-top"><h2 class="ml-modal-title">SKINS &amp; VERSO</h2><button class="ml-close-btn" data-close-modal="1">${ICO.close}</button></div>
      <div class="ml-modal-body" style="border-top:1px solid var(--tinta-line)">
        <nav class="ml-nav">${ALL_ROLES.map(r => `<button class="ml-nav-btn ${ui.skinRole===r?'active':''}" data-skin-role="${r}">${ROLE_META[r].name}</button>`).join('')}</nav>
        <div class="ml-pane">
          <div class="ml-sec"><h3 class="ml-sec-title">EDIÇÃO PARA ${ROLE_META[ui.skinRole].name}</h3>
            <div class="ml-skin-grid">${SKIN_THEMES.map(t => `<button class="ml-skin-card ${(ui.skins[ui.skinRole]||'classic')===t.id?'active':''}" data-set-skin="${t.id}">
              <img src="${SKINS[ui.skinRole][t.id]}" alt="${t.name}" />
              <div class="ml-skin-name">${t.name}</div><div class="ml-skin-sub">${t.sub}</div>
            </button>`).join('')}</div>
          </div>
          <div class="ml-sec"><h3 class="ml-sec-title">VERSO DO BARALHO</h3>
            <div class="ml-seg">${DECK_BACKS.map(b => `<button class="ml-seg-btn ${ui.deckBack===b.id?'active':''}" data-set-back="${b.id}">${b.name}</button>`).join('')}</div>
          </div>
        </div>
      </div>
    </div></div>`;
  }
  if (ui.optionsOpen) {
    html += `<div class="modal-scrim" data-close-modal="1"><div class="ml-modal" style="max-width:540px" onclick="event.stopPropagation()">
      <div class="ml-modal-top"><h2 class="ml-modal-title">OPÇÕES &amp; SOM</h2><button class="ml-close-btn" data-close-modal="1">${ICO.close}</button></div>
      <div class="ml-pane" style="padding:16px">
        <div class="ml-opt-row"><span class="ml-opt-lbl">Música Jazz-Noir</span><div class="ml-seg"><button class="ml-seg-btn ${ui.musicOn?'active':''}" data-set-music="1">on</button><button class="ml-seg-btn ${!ui.musicOn?'active':''}" data-set-music="0">off</button></div></div>
        <div class="ml-opt-row"><span class="ml-opt-lbl">Efeitos Sonoros</span><div class="ml-seg"><button class="ml-seg-btn ${ui.sfxOn?'active':''}" data-set-sfx="1">on</button><button class="ml-seg-btn ${!ui.sfxOn?'active':''}" data-set-sfx="0">off</button></div></div>
        <div class="ml-opt-row"><span class="ml-opt-lbl">Ambiente de Salão</span><div class="ml-seg"><button class="ml-seg-btn ${ui.ambOn?'active':''}" data-set-amb="1">on</button><button class="ml-seg-btn ${!ui.ambOn?'active':''}" data-set-amb="0">off</button></div></div>
        <div class="ml-opt-row"><span class="ml-opt-lbl">Filtro CRT</span><div class="ml-seg"><button class="ml-seg-btn ${ui.crt?'active':''}" data-set-crt="1">on</button><button class="ml-seg-btn ${!ui.crt?'active':''}" data-set-crt="0">off</button></div></div>
        ${ui.room ? `<div style="margin-top:14px;display:flex;gap:8px;justify-content:flex-end">
          ${ui.room.hostId === ui.youId && ui.screen === 'playing' ? `<button class="btn btn-gold btn-sm" data-back-lobby="1">VOLTAR AO LOBBY</button>` : ''}
          <button class="btn btn-red btn-sm" data-leave-room="1">SAIR DA SALA</button>
        </div>` : ''}
      </div>
    </div></div>`;
  }
  if (ui.rulesOpen) {
    html += `<div class="modal-scrim" data-close-modal="1"><div class="ml-modal" style="max-width:680px" onclick="event.stopPropagation()">
      <div class="ml-modal-top"><h2 class="ml-modal-title">REGRAS DO COUP ONLINE</h2><button class="ml-close-btn" data-close-modal="1">${ICO.close}</button></div>
      <div class="ml-pane" style="padding:16px">
        <p class="ml-guide-p"><strong>Objetivo:</strong> ser o último jogador com influência (cartas fechadas). Você pode <strong>blefar qualquer ação</strong> — se ninguém clicar <strong>DUVIDO!</strong>, ela acontece.</p>
        <p class="ml-guide-p"><strong>Regra oficial de 5 papéis:</strong> Embaixador (Troca 2) e Inquisidor (Troca 1 ou Espiar) nunca jogam juntos. O baralho escala automaticamente: <strong>2x/papel</strong> em 2 jog. (10 cartas), <strong>3x</strong> em 3–5 jog. (15), <strong>4x</strong> em 6–8 jog. (20) e <strong>5x</strong> em 9–10 jog. (25).</p>
        <p class="ml-guide-p"><strong>Anti-trapaça &amp; Reconexão:</strong> só o servidor conhece as cartas fechadas. Se recarregar a página ou oscilar o 4G, você reconecta direto na sua mão.</p>
        <div class="ml-rival-grid" style="margin-top:10px">${ALL_ROLES.map(r => `<div class="ml-opt-row"><span style="font-family:var(--font-cond);color:${ROLE_META[r].hue}">${ROLE_META[r].name}</span><span style="font-size:0.74rem;color:var(--papel-dim)">${ROLE_META[r].act} · ${ROLE_META[r].blk}</span></div>`).join('')}</div>
      </div>
    </div></div>`;
  }
  if (ui.logOpen && ui.G) {
    html += `<div class="modal-scrim" data-close-modal="1"><div class="ml-modal" style="max-width:480px" onclick="event.stopPropagation()">
      <div class="ml-modal-top"><h2 class="ml-modal-title">HISTÓRICO DA MESA</h2><button class="ml-close-btn" data-close-modal="1">${ICO.close}</button></div>
      <div class="ml-pane" style="padding:12px">${ui.G.logs.map(l => `<div class="feed-item tone-${l.tone}"><span class="feed-t">T${l.turn}</span>${escHTML(l.text)}</div>`).join('')}</div>
    </div></div>`;
  }
  return html;
}

function render() {
  document.getElementById('crt').classList.toggle('off', !ui.crt);
  document.body.className = 'back-' + (ui.deckBack || 'crimson');
  audio.sfxOn = ui.sfxOn; audio.musicOn = ui.musicOn; audio.ambOn = ui.ambOn; audio.sfxVol = ui.sfxVol; audio.musicVol = ui.musicVol; audio.syncLevels();

  const root = document.getElementById('root');
  const connBadge = `<span class="on-conn-pill ${ui.connState !== 'open' ? 'warn' : ''}">${ui.connState === 'open' ? 'ONLINE' : 'CONECTANDO...'}</span>`;

  // === SCREEN 1: ONLINE HOME ===
  if (ui.screen === 'home' || !ui.room) {
    root.innerHTML = `<main class="on-shell">${BRASS_CORNERS_HTML}
      <header class="ml-brand">
        <img class="ml-crest-img" src="${COUP_CREST}" alt="Brasão COUP" draggable="false" />
        <div class="ml-logo-stack">
          <div class="ml-wordmark-box"><h1 class="ml-wordmark">COUP</h1></div>
          <div class="ml-logo-tag">A CORTE DA TRAIÇÃO · ONLINE ${connBadge}</div>
        </div>
      </header>

      <section class="on-home-grid">
        <div class="on-card">
          <h2 class="on-card-title">CRIAR SALA PRIVADA</h2>
          <p class="on-card-sub">Gere um código curto e um link de convite para jogar com amigos (2 a 10 jogadores, com bots opcionais).</p>
          <div class="on-field">
            <label class="on-lbl" for="on-name-inp">SEU APELIDO NA MESA</label>
            <input class="on-input" id="on-name-inp" type="text" maxlength="16" placeholder="Ex.: DIOGO" value="${escHTML(ui.nameInput)}" />
          </div>
          <div class="on-field">
            <span class="on-lbl">ESCOLHA SEU AVATAR</span>
            <div class="on-ava-row">${AVATARS.map(a => `<button class="on-ava-btn ${ui.avatar===a?'active':''}" data-pick-ava="${a}" title="${a}"><img src="${RIVAL_PORTRAITS[a]}" alt="${a}" /></button>`).join('')}</div>
          </div>
          <button class="btn btn-gold" style="margin-top:auto" data-create-room="1" ${ui.connState!=='open'?'disabled':''}>${ICO.play} CRIAR NOVA SALA</button>
        </div>

        <div class="on-card is-join">
          <h2 class="on-card-title">ENTRAR COM CÓDIGO</h2>
          <p class="on-card-sub">Recebeu um código ou link do anfitrião? Cole abaixo para sentar na corte.</p>
          <div class="on-field">
            <label class="on-lbl" for="on-code-inp">CÓDIGO DA SALA (4 LETRAS)</label>
            <input class="on-input is-code" id="on-code-inp" type="text" maxlength="6" placeholder="K7M9" value="${escHTML(ui.joinCode)}" />
          </div>
          <button class="btn btn-red" style="margin-top:auto" data-join-room="1" ${ui.connState!=='open'?'disabled':''}>ENTRAR NA SALA</button>
        </div>
      </section>

      <footer class="ml-footer">
        <div class="ml-footer-left">
          <button class="ml-btn-light" data-open-rules="1">${ICO.book} GUIA</button>
          <button class="ml-btn-dark" data-open-skins="1">${ICO.palette} SKINS</button>
          <button class="ml-btn-dark" data-open-opt="1">${ICO.gear} SOM</button>
        </div>
      </footer>
    </main>${renderModals()}`;
    bindEvents();
    return;
  }

  // === SCREEN 2: ONLINE LOBBY ===
  if (ui.screen === 'lobby' || !ui.G) {
    const room = ui.room, cfg = room.config, isHost = room.hostId === ui.youId;
    const connectedHumans = room.members.filter(m => m.connected).length;
    const totalSeats = connectedHumans + cfg.botCount;
    const cpr = copiesPreview(Math.max(2, totalSeats));
    const maxBots = Math.max(0, Math.min(5, 10 - room.members.length));

    root.innerHTML = `<main class="on-shell">${BRASS_CORNERS_HTML}
      <header class="on-room-banner">
        <div class="on-code-box">
          <img class="rail-crest-mini" style="width:32px;height:32px" src="${COUP_CREST}" alt="" />
          <div>
            <div class="on-lbl">SALA PRIVADA ${connBadge}</div>
            <div class="on-code-val">${escHTML(room.code)}</div>
          </div>
        </div>
        <div class="on-banner-actions">
          <button class="btn btn-gold btn-sm" data-copy-invite="1">${ICO.link} COPIAR LINK</button>
          <button class="btn btn-slate btn-sm" data-open-skins="1">${ICO.palette} SKINS</button>
          <button class="btn btn-slate btn-sm" data-open-opt="1" aria-label="Opções">${ICO.gear}</button>
          <button class="btn btn-red btn-sm" data-leave-room="1">SAIR</button>
        </div>
      </header>

      <section class="on-lobby-wrap">
        <div class="on-card">
          <h2 class="on-card-title">MESA (${totalSeats}/10 JOGADORES)</h2>
          <p class="on-card-sub">Placar acumulado desta sessão · Baralho automático: <strong>${cpr}x/papel (${5 * cpr} cartas)</strong></p>
          <div class="on-member-list">
            ${room.members.map(m => `<div class="on-member-row ${m.id===ui.youId?'is-me':''} ${!m.connected?'is-off':''}">
              <img class="on-member-ava" src="${RIVAL_PORTRAITS[m.avatar] || RIVAL_PORTRAITS['BARÃO VEX']}" alt="${escHTML(m.name)}" />
              <div class="on-member-info">
                <div class="on-member-name">
                  <span>${escHTML(m.name)}</span>
                  ${m.isHost ? `<span class="on-member-tag is-gold">HOST</span>` : ''}
                  ${m.id===ui.youId ? `<span class="on-member-tag">VOCÊ</span>` : ''}
                  ${!m.connected ? `<span class="on-member-tag is-off">OFFLINE</span>` : ''}
                </div>
              </div>
              <span class="on-member-score">${m.wins} VIT.</span>
            </div>`).join('')}
            ${Array.from({ length: cfg.botCount }, (_, i) => `<div class="on-member-row">
              <img class="on-member-ava" src="${RIVAL_PORTRAITS[AVATARS[i % AVATARS.length]]}" alt="Bot" />
              <div class="on-member-info">
                <div class="on-member-name"><span>RIVAL BOT #${i + 1}</span><span class="on-member-tag is-bot">IA · ${cfg.botDiff.toUpperCase()}</span></div>
              </div>
              <span class="on-member-score">BOT</span>
            </div>`).join('')}
          </div>
          ${isHost
            ? `<button class="btn btn-gold" style="margin-top:auto" data-start-online="1" ${totalSeats < 2 ? 'disabled' : ''}>${ICO.play} INICIAR PARTIDA (${totalSeats} JOG.)</button>`
            : `<div class="on-spec-bar" style="margin-top:auto">AGUARDANDO O ANFITRIÃO INICIAR A MESA...</div>`}
        </div>

        <div class="on-card is-join">
          <h2 class="on-card-title">REGRAS DA SALA ${isHost ? '' : '(SÓ O HOST EDITA)'}</h2>
          <div class="on-cfg-list">
            <div class="on-cfg-row"><span class="on-lbl">MODO</span>
              <div class="ml-seg">${['classic','blitz','bluff'].map(mid => `<button class="ml-seg-btn ${cfg.mode===mid?'active':''}" ${isHost?`data-cfg-mode="${mid}"`:'disabled'}>${GAME_MODES[mid].name}</button>`).join('')}</div>
            </div>
            <div class="on-cfg-row"><span class="on-lbl">BARALHO</span>
              <div class="ml-seg">
                <button class="ml-seg-btn ${!cfg.useInquisitor?'active':''}" ${isHost?'data-cfg-inq="0"':'disabled'}>Embaixador</button>
                <button class="ml-seg-btn ${cfg.useInquisitor?'active':''}" ${isHost?'data-cfg-inq="1"':'disabled'}>Inquisidor</button>
              </div>
            </div>
            <div class="on-cfg-row"><span class="on-lbl">BOTS EXTRAS</span>
              <div class="ml-seg">${[0,1,2,3,4,5].filter(n => n <= maxBots).map(n => `<button class="ml-seg-btn ${cfg.botCount===n?'active':''}" ${isHost?`data-cfg-bots="${n}"`:'disabled'}>${n}</button>`).join('')}</div>
            </div>
            <div class="on-cfg-row"><span class="on-lbl">NÍVEL BOTS</span>
              <div class="ml-seg">${['casual','court','ruthless'].map(d => `<button class="ml-seg-btn ${cfg.botDiff===d?'active':''}" ${isHost?`data-cfg-diff="${d}"`:'disabled'}>${d==='casual'?'casual':d==='court'?'corte':'implacável'}</button>`).join('')}</div>
            </div>
            <div class="on-cfg-row"><span class="on-lbl">GOLPE</span>
              <div class="ml-seg">
                <button class="ml-seg-btn ${cfg.guessingCoup?'active':''}" ${isHost?'data-cfg-guess="1"':'disabled'}>Adivinhação</button>
                <button class="ml-seg-btn ${!cfg.guessingCoup?'active':''}" ${isHost?'data-cfg-guess="0"':'disabled'}>Clássico</button>
              </div>
            </div>
            <div class="on-cfg-row"><span class="on-lbl">CURINGAS</span>
              <div class="ml-seg">
                <button class="ml-seg-btn ${cfg.useJokers?'active':''}" ${isHost?'data-cfg-jok="1"':'disabled'}>on</button>
                <button class="ml-seg-btn ${!cfg.useJokers?'active':''}" ${isHost?'data-cfg-jok="0"':'disabled'}>off</button>
              </div>
            </div>
            <div class="on-cfg-row"><span class="on-lbl">TIMER REAÇÃO</span>
              <div class="ml-seg">${[0,15,20,25].map(s => `<button class="ml-seg-btn ${cfg.timerSec===s?'active':''}" ${isHost?`data-cfg-timer="${s}"`:'disabled'}>${s===0?'off':s+'s'}</button>`).join('')}</div>
            </div>
          </div>
        </div>
      </section>
      <div style="font-size:0.72rem;color:var(--papel-dim)">Compartilhe o código <strong>${escHTML(room.code)}</strong> ou o link no WhatsApp/Discord.</div>
    </main>${renderModals()}`;
    bindEvents();
    return;
  }

  // === SCREEN 3: ONLINE IN-GAME TABLE ===
  const G = ui.G, room = ui.room, isHost = room.hostId === ui.youId;
  const me = G.players.find(p => p.id === ui.youId);
  const isSpec = !me || me.cards.every(c => c.revealed);
  const opps = G.players.filter(p => p.id !== ui.youId);
  const active = G.players[G.curIdx] || G.players[0];
  const isMyTurn = Boolean(me && !isSpec && G.phase === 'ACTION_SELECT' && active.id === me.id);

  // Revealed counts for Live Card Counter
  const rev = {};
  for (const p of G.players) for (const c of p.cards) if (c.revealed && c.role) rev[c.role] = (rev[c.role] || 0) + 1;
  const fallenCards = G.players.flatMap(pl => pl.cards.filter(c => c.revealed && c.role));
  const graveStackHTML = fallenCards.length
    ? fallenCards.slice(-5).map((c, idx) => {
        const ang = ((idx % 2 === 0 ? -1 : 1) * (3 + idx * 2.2)).toFixed(1), off = idx * 2;
        return `<div class="grave-mini" style="transform:translate(${off}px,${-off}px) rotate(${ang}deg)"><img src="${portraitOf(c.role)}" alt="${ROLE_META[c.role].name}" /><div class="grave-mini-bar" style="--gm-hue:${ROLE_META[c.role].hue}">${ROLE_META[c.role].short}</div></div>`;
      }).join('')
    : `<div class="grave-empty">VAZIO</div>`;

  // Eligibility helpers
  const canChalMe = Boolean(me && !isSpec && (
    (G.phase === 'ACTION_CHALLENGE' && G.pendingAction && G.pendingAction.actorId !== me.id && !G.passedIds.includes(me.id)) ||
    (G.phase === 'BLOCK_CHALLENGE' && G.pendingBlock && G.pendingBlock.blockerId !== me.id && !G.passedIds.includes(me.id))
  ));
  const canBlkMe = Boolean(me && !isSpec && G.phase === 'BLOCK_WINDOW' && G.pendingAction && G.pendingAction.actorId !== me.id
    && (!G.pendingAction.targetId || G.pendingAction.targetId === me.id) && !G.passedIds.includes(me.id));
  const humLose = Boolean(me && G.phase === 'LOSE_INFLUENCE' && G.loss && G.loss.playerId === me.id);
  const humExch = Boolean(me && G.phase === 'AMBASSADOR_EXCHANGE' && G.exchange && G.exchange.playerId === me.id && Array.isArray(G.exchange.drawn));
  const humSpy  = Boolean(me && G.phase === 'INQUISITOR_SPY' && G.spyState && G.spyState.actorId === me.id && G.spyState.card);

  const byIdL = (id) => G.players.find(p => p.id === id) || { name: '?' };
  const myAlive = me ? me.cards.filter(c => !c.revealed) : [];
  const hasMyRole = (r) => myAlive.some(c => c.role === r);

  // Center Focus Prompt
  const timerHTML = ui.localDeadlineAt ? `<div class="timer-bar"><div id="timer-fill" class="timer-fill" style="width:100%"></div></div>` : '';
  let focusHTML = '';
  if (ui.targeting) {
    focusHTML = `<div class="notice-card"><h3>ESCOLHA O ALVO (${actMetaLocal(G, ui.targeting).label.toUpperCase()})</h3><p>Clique em um oponente acima.</p><button class="btn btn-slate btn-sm" data-cancel-target="1">CANCELAR</button></div>`;
  } else if (G.phase === 'ACTION_CHALLENGE' && G.pendingAction) {
    const ac = byIdL(G.pendingAction.actorId), tg = G.pendingAction.targetId ? byIdL(G.pendingAction.targetId) : null, rl = G.pendingAction.claimedRole;
    focusHTML = `<div class="focus-row">
      <div class="card-slam">${cardHTML({ role: rl, size: 'sm', lit: true })}</div>
      <div class="focus-copy">
        <div class="focus-headline">${escHTML(ac.name)} declarou <span class="role-chip" style="background:${ROLE_META[rl].hue}">${ROLE_META[rl].name}</span></div>
        <div class="focus-detail">${actMetaLocal(G, G.pendingAction.type).label}${tg ? ` em ${escHTML(tg.name)}` : ''}.</div>
        ${canChalMe ? `${timerHTML}<div class="focus-actions">
          <button class="btn btn-red" data-challenge="1">${ICO.bolt} DUVIDO <span class="kbd-inline">D</span></button>
          <button class="btn btn-slate" data-pass="1">ACREDITAR <span class="kbd-inline">A</span></button>
        </div>` : `<div class="focus-detail">Aguardando respostas da mesa...</div>`}
      </div>
    </div>`;
  } else if (G.phase === 'BLOCK_WINDOW' && G.pendingAction) {
    const ac = byIdL(G.pendingAction.actorId), tg = G.pendingAction.targetId ? byIdL(G.pendingAction.targetId) : null;
    const roles = actMetaLocal(G, G.pendingAction.type).blockBy;
    focusHTML = `<div class="focus-row">
      <div class="focus-copy">
        <div class="focus-headline">${escHTML(ac.name)}: ${actMetaLocal(G, G.pendingAction.type).label}${tg ? ` em ${escHTML(tg.name)}` : ''}</div>
        ${canBlkMe ? `${timerHTML}<div class="focus-actions">
          ${roles.map(r => `<button class="btn btn-gold" data-block="${r}">${ICO.shield} ${ROLE_META[r].name}${hasMyRole(r) ? '' : ' (BLEFE)'}</button>`).join('')}
          <button class="btn btn-slate" data-pass="1">PASSAR <span class="kbd-inline">A</span></button>
        </div>` : `<div class="focus-detail">Aguardando possível bloqueio...</div>`}
      </div>
    </div>`;
  } else if (G.phase === 'BLOCK_CHALLENGE' && G.pendingBlock) {
    const blk = byIdL(G.pendingBlock.blockerId), rl = G.pendingBlock.claimedRole;
    focusHTML = `<div class="focus-row">
      <div class="card-slam">${cardHTML({ role: rl, size: 'sm', lit: true })}</div>
      <div class="focus-copy">
        <div class="focus-headline">${escHTML(blk.name)} bloqueou com <span class="role-chip" style="background:${ROLE_META[rl].hue}">${ROLE_META[rl].name}</span></div>
        ${canChalMe ? `${timerHTML}<div class="focus-actions">
          <button class="btn btn-red" data-challenge="1">${ICO.bolt} DUVIDO <span class="kbd-inline">D</span></button>
          <button class="btn btn-slate" data-pass="1">ACEITAR <span class="kbd-inline">A</span></button>
        </div>` : `<div class="focus-detail">Aguardando respostas da mesa...</div>`}
      </div>
    </div>`;
  } else if (G.phase === 'REVEAL_SHOWDOWN' && G.showdown) {
    focusHTML = `<div class="focus-row">
      ${cardHTML({ role: G.showdown.role, size: 'sm', lit: G.showdown.wasTruth, dead: !G.showdown.wasTruth, flip: true })}
      <div class="focus-copy">
        <div class="focus-headline">${G.showdown.wasTruth ? 'CARTA COMPROVADA' : 'BLEFE DESMASCARADO'}</div>
        <div class="focus-detail">${escHTML(G.showdown.summary)}</div>
        <div class="focus-actions"><button class="btn btn-gold btn-sm" data-continue="1">CONTINUAR <span class="kbd-inline">SPC</span></button></div>
      </div>
    </div>`;
  } else if (G.phase === 'COUP_SHOWDOWN' && G.coupShowdown) {
    focusHTML = `<div class="focus-row">
      ${cardHTML({ role: G.coupShowdown.guessedRole, size: 'sm', lit: G.coupShowdown.hit, dead: !G.coupShowdown.hit, flip: true })}
      <div class="focus-copy">
        <div class="focus-headline">${G.coupShowdown.hit ? 'GOLPE CERTEIRO' : 'PALPITE ERRADO'}</div>
        <div class="focus-detail">${escHTML(G.coupShowdown.summary)}</div>
        <div class="focus-actions"><button class="btn btn-gold btn-sm" data-continue="1">CONTINUAR <span class="kbd-inline">SPC</span></button></div>
      </div>
    </div>`;
  } else if (humLose) {
    focusHTML = `<div class="notice-card"><h3>PERDA DE INFLUÊNCIA</h3><p>${escHTML(G.loss.reason)} — clique em 1 carta viva abaixo para revelar.</p></div>`;
  } else if (G.phase === 'ACTION_BEAT' && G.beat) {
    focusHTML = `<div class="focus-row">
      ${G.beat.role ? `<div class="card-slam">${cardHTML({ role: G.beat.role, size: 'sm' })}</div>` : ''}
      <div class="focus-copy">
        <div class="focus-headline">${escHTML(G.beat.title)}</div>
        <div class="focus-detail">${escHTML(G.beat.sub)}</div>
        <div class="focus-actions"><button class="btn btn-slate btn-sm" data-continue="1">PRÓXIMO</button></div>
      </div>
    </div>`;
  } else if (isMyTurn) {
    focusHTML = `<div class="idle-cue">${me.coins >= mandatoryAt(G) ? `${mandatoryAt(G)}+ MOEDAS: GOLPE OBRIGATÓRIO` : 'SUA VEZ'}</div>
      <div class="idle-sub">${me.coins >= mandatoryAt(G) ? 'Selecione Golpe abaixo para escolher um alvo.' : 'Escolha uma jogada abaixo. Borda dourada = carta na mão.'}</div>`;
  } else {
    focusHTML = `<div class="idle-cue">VEZ DE ${escHTML(active.name)}</div>
      <div class="idle-sub">Aguardando jogada...</div>`;
  }

  const actionList = G.useInquisitor
    ? ['income', 'foreign_aid', 'coup', 'tax', 'assassinate', 'steal', 'exchange', 'investigate']
    : ['income', 'foreign_aid', 'coup', 'tax', 'assassinate', 'steal', 'exchange'];

  const canActLocal = (a) => {
    if (!isMyTurn) return false;
    if (me.coins >= mandatoryAt(G)) return a === 'coup';
    const m = actMetaLocal(G, a);
    if (!m || me.coins < m.cost) return false;
    if (m.target && !opps.some(o => o.cards.some(c => !c.revealed))) return false;
    return true;
  };

  // Sub-modals: Coup Guess, Exchange, Spy, Game Over
  const coupTgt = ui.coupTargetId ? byIdL(ui.coupTargetId) : null;
  const coupModal = (coupTgt && G.guessingCoup) ? `<div class="modal-scrim" data-cancel-coup="1"><div class="modal-panel" style="text-align:center" onclick="event.stopPropagation()">
    <h2>GOLPE EM ${escHTML(coupTgt.name)}</h2>
    <p>Adivinhe 1 carta oculta de ${escHTML(coupTgt.name)}:</p>
    <div class="pick-cards">${G.activeRoles.map(r => cardHTML({ role: r, size: 'sm', interactive: true, attr: `data-guess="${r}"` })).join('')}</div>
    <button class="btn btn-slate btn-sm" data-cancel-coup="1">CANCELAR</button>
  </div></div>` : '';

  const exchModal = humExch ? `<div class="modal-scrim"><div class="modal-panel" style="text-align:center">
    <h2>${G.useInquisitor ? 'TROCA DO INQUISIDOR (1 CARTA)' : 'TROCA DO EMBAIXADOR (2 CARTAS)'}</h2>
    <p>Escolha <strong>${G.exchange.keepCount}</strong> ${G.exchange.keepCount === 1 ? 'carta' : 'cartas'} para manter.</p>
    <div class="pick-cards">${[...myAlive, ...G.exchange.drawn].map(c => cardHTML({ role: c.role, size: 'md', interactive: true, selected: ui.exchangeSel.includes(c.id), attr: `data-exch="${c.id}"` })).join('')}</div>
    <button class="btn btn-green" data-confirm-exch="1" ${ui.exchangeSel.length !== G.exchange.keepCount ? 'disabled' : ''}>CONFIRMAR (${ui.exchangeSel.length}/${G.exchange.keepCount})</button>
  </div></div>` : '';

  const spyModal = humSpy ? `<div class="modal-scrim"><div class="modal-panel" style="text-align:center">
    <h2>INQUISIDOR: CARTA DE ${escHTML(byIdL(G.spyState.targetId).name)}</h2>
    <div class="pick-cards">${cardHTML({ role: G.spyState.card.role, size: 'md', lit: true, flip: true })}</div>
    <div class="menu-row">
      <button class="btn btn-slate" data-spy-keep="1">MANTER CARTA</button>
      <button class="btn btn-red" data-spy-swap="1" ${G.deckCount === 0 ? 'disabled' : ''}>FORÇAR TROCA</button>
    </div>
  </div></div>` : '';

  const endModal = G.phase === 'GAME_OVER' ? `<div class="modal-scrim"><div class="modal-panel end-modal-panel">
    <div class="end-head-row">
      <h2>${G.winnerId === ui.youId ? 'VITÓRIA NA CORTE!' : `${escHTML(byIdL(G.winnerId).name)} VENCEU`}</h2>
      <span class="end-hl-tag ${G.winnerId===ui.youId?'win':'death'}">SALA ${escHTML(room.code)}</span>
    </div>
    <div class="end-hl-title">PLACAR DA SESSÃO</div>
    <div class="session-board">${Object.entries(room.scores || {}).sort((a,b)=>b[1]-a[1]).map(([n, w]) => `<span class="session-chip">${escHTML(n)} <b>${w}</b></span>`).join('')}</div>
    <div class="menu-row" style="margin-top:14px">
      ${isHost ? `<button class="btn btn-gold" data-rematch="1">${ICO.play} REVANCHE</button><button class="btn btn-slate" data-back-lobby="1">LOBBY</button>` : `<span style="font-size:0.78rem;color:var(--papel-dim)">Aguardando o anfitrião iniciar revanche...</span>`}
    </div>
  </div></div>` : '';

  const deckHTML = `<div class="deck-slice" style="transform:translate(4px,4px)"></div><div class="deck-slice" style="transform:translate(2px,2px)"></div><div class="deck-face"><div class="card-back-art"><span class="deck-num">${G.deckCount}</span></div></div>`;

  root.innerHTML = `<div class="game-shell">
    <aside class="left-rail">
      <div class="mob-hud">
        <div class="mob-hud-r1">
          <span class="mob-hud-brand">
            <img class="rail-crest-mini" src="${COUP_CREST}" alt="" />
            <span class="mob-hud-title">COUP</span>
            <span class="mob-hud-turn">T${String(G.turn).padStart(2,'0')}</span>
          </span>
          <span class="mob-hud-stats">
            <span class="mob-hud-stat">M:<b class="c-b">${G.deckCount}</b></span>
            <span class="mob-hud-stat">G:<b>${coupCostLocal(G)}</b></span>
            <span class="mob-hud-stat"><b>${escHTML(room.code)}</b></span>
          </span>
          <span class="mob-hud-btns">
            <button class="mob-hud-btn" data-open-opt="1" aria-label="Opções">${ICO.gear}</button>
            <button class="mob-hud-btn is-gold" data-open-rules="1">GUIA</button>
            <button class="mob-hud-btn" data-open-log="1">LOG</button>
          </span>
        </div>
        <div class="mob-hud-r2">
          <div class="mob-cc-row">${G.activeRoles.map(r => {
            const rem = Math.max(0, G.copiesPerRole - (rev[r] || 0));
            return `<span class="mob-cc ${rem===0?'is-zero':''}" style="--cc-hue:${ROLE_META[r].hue}">${ROLE_META[r].short} ${rem}</span>`;
          }).join('')}</div>
          ${G.joker ? `<span class="mob-tag-chip" title="${G.joker.desc}">${G.joker.name} (${G.jokerLeft}T)</span>` : ''}
        </div>
      </div>

      <div class="rail-brand">
        <span style="display:inline-flex;align-items:center;gap:7px"><img class="rail-crest-mini" src="${COUP_CREST}" alt="" /><strong>COUP</strong></span>
        <span class="turn-pill">T${String(G.turn).padStart(2,'0')} · ${escHTML(room.code)}</span>
      </div>

      <div class="metrics-row">
        <div class="metric-well"><div class="metric-val c-blue">${G.deckCount}</div><div class="metric-sub">MONTE</div></div>
        <div class="metric-well"><div class="metric-val c-gold">${coupCostLocal(G)}</div><div class="metric-sub">GOLPE</div></div>
      </div>

      <div class="card-counter-bar" title="Cópias vivas de cada carta ainda em jogo">
        ${G.activeRoles.map(r => {
          const rem = Math.max(0, G.copiesPerRole - (rev[r] || 0));
          return `<span class="cc-pill ${rem===0?'is-zero':''}" style="--cc-hue:${ROLE_META[r].hue}"><span>${ROLE_META[r].short}</span><span class="cc-cnt">${rem}/${G.copiesPerRole}</span></span>`;
        }).join('')}
      </div>

      ${G.joker ? `<div class="modifier-well">
        <div class="joker-emblem">J</div>
        <div class="mod-body">
          <div class="mod-head"><span class="mod-name">${G.joker.name}</span><span class="mod-cd">${G.jokerLeft}T</span></div>
          <div class="mod-desc">${G.joker.desc}</div>
        </div>
      </div>` : ''}

      <div class="taunt-bar" title="Provocações rápidas para a mesa">
        <button class="btn-taunt" data-taunt="calm">Confia</button>
        <button class="btn-taunt" data-taunt="bait">Paga p/ ver</button>
        <button class="btn-taunt" data-taunt="warn">Blefe</button>
      </div>

      <div class="feed-well">
        ${G.logs.map(l => `<div class="feed-item tone-${l.tone}"><span class="feed-t">T${l.turn}</span>${escHTML(l.text)}</div>`).join('')}
      </div>

      <div class="rail-footer">
        <button class="btn btn-slate btn-sm" data-open-opt="1">${ICO.gear} OPÇÕES</button>
        <button class="btn btn-gold btn-sm" data-open-rules="1">${ICO.book} GUIA</button>
      </div>
    </aside>

    <main class="felt-stage">${BRASS_CORNERS_HTML}<div class="felt-arc" aria-hidden="true"></div>${FELT_MEDALLION_SVG}<div class="felt-watermark" aria-hidden="true">COUP // ONLINE</div>
      <section class="opponents-row">
        ${opps.map(b => {
          const alive = b.cards.some(c => !c.revealed), isT = active.id === b.id && G.phase !== 'GAME_OVER';
          const isTgt = Boolean(ui.targeting && alive);
          const spy = G.spied && G.spied[b.id];
          const cls = ['opp-slot', !alive ? 'dead' : '', isT ? 'active' : '', isTgt ? 'targetable' : ''].filter(Boolean).join(' ');
          const rp = b.isBot && G.rivalPassives ? RIVAL_PASSIVES[b.name] : null;
          return `<div class="${cls}" data-seat="${b.id}" ${isTgt ? `data-target="${b.id}"` : ''}>
            <div class="opp-plate">
              <img class="opp-ava" src="${RIVAL_PORTRAITS[b.avatar] || RIVAL_PORTRAITS['BARÃO VEX']}" alt="${escHTML(b.name)}" draggable="false" />
              ${isT ? `<span class="dealer-chip">V</span>` : ''}
              <span class="opp-name">${escHTML(b.name)}</span>
              <span class="opp-coins" data-coin="${b.id}">${ICO.coin}${b.coins}</span>
            </div>
            <div class="opp-meta-row">
              <span class="opp-arch" ${rp ? `title="${rp.name}: ${rp.desc}"` : ''}>${b.isBot ? (ARCH_LABEL[b.arch] || 'BOT') : (b.connected ? 'HUMANO' : 'OFFLINE')}${rp ? '<span class="opp-passive-dot"></span>' : ''}</span>
              ${alive && (G.claimed[b.id] || []).length ? `<span class="opp-claim">CLAMOU: ${ROLE_META[G.claimed[b.id][G.claimed[b.id].length - 1]].short}</span>` : ''}
            </div>
            <div class="opp-cards">${b.cards.map(c => cardHTML({ role: c.revealed ? c.role : (spy && spy.cardId === c.id ? spy.role : null), faceDown: !c.revealed && !(spy && spy.cardId === c.id), dead: c.revealed, size: 'xs', flip: Boolean(ui.justFlipped[c.id]) })).join('')}</div>
            ${isTgt ? `<span class="status-flag flag-tgt">ATACAR ${escHTML(b.name)}</span>` : (b.status ? `<span class="status-flag flag-${b.status}">${b.status==='pass'?'PASSOU':b.status==='chal'?'DUVIDOU!':'BLOQUEIO'}</span>` : '')}
            ${b.speech && alive ? `<div class="opp-speech">${escHTML(b.speech)}</div>` : ''}
          </div>`;
        }).join('')}
      </section>

      <section id="felt-center-anchor" class="felt-center">
        <div class="felt-props">
          <div class="felt-deck"><div class="prop-mat"><div class="deck-3d">${deckHTML}</div></div><span class="prop-lbl">BARALHO</span></div>
          <div class="felt-treasury" id="treasury-anchor">
            <div class="treasury-tray"><div class="treasury-pile"><div class="coin-col">${coinTowerHTML(6,6)}</div><div class="coin-col">${coinTowerHTML(4,5)}</div></div><span class="royal-chip"></span></div>
            <span class="prop-lbl">TESOURO</span>
          </div>
        </div>
        <div class="felt-props-right" aria-hidden="true">
          <div class="grave-mat"><div class="grave-stack">${graveStackHTML}</div><span class="prop-lbl">REVELADAS (${fallenCards.length})</span></div>
          ${WAX_SEAL_SVG}
        </div>
        <div class="center-focus">${focusHTML}</div>
      </section>

      <section class="player-zone">
        ${isSpec ? `<div class="on-spec-bar">MODO ESPECTADOR — ASSISTINDO A CORTE</div>` : `
        <div class="hand-stage">
          <div class="my-coins-wrap">
            <div class="my-mini-tower" aria-hidden="true">${coinTowerHTML(me.coins, 9)}</div>
            <div class="my-coins-stack ${me.coins >= coupCostLocal(G) ? 'has-coup' : ''}" data-seat="${me.id}" data-coin="${me.id}">
              <div style="display:flex;align-items:center;gap:6px;">
                ${active.id === me.id && G.phase !== 'GAME_OVER' ? `<span class="dealer-chip">V</span>` : ''}
                <div class="my-coins-num">${me.coins}</div>
              </div>
              <div class="my-coins-lbl">MOEDAS</div>
            </div>
          </div>
          <div class="my-fan">
            ${me.cards.map(c => {
              const sac = humLose && !c.revealed;
              return cardHTML({ role: c.role, dead: c.revealed, size: 'md', interactive: sac, lit: sac, flip: Boolean(ui.justFlipped[c.id]), attr: sac ? `data-lose="${c.id}"` : '' });
            }).join('')}
          </div>
        </div>
        <div class="action-dock ${!isMyTurn ? 'dim' : ''}">
          <div class="action-strip">
            ${actionList.map((a, idx) => {
              const m = actMetaLocal(G, a), en = canActLocal(a), has = m.role ? hasMyRole(m.role) : false;
              const bKind = a === 'coup' ? 'is-coup' : m.role ? ('is-role' + (has ? ' is-owned' : '')) : 'is-base';
              const thumb = m.role ? `<img class="act-thumb" src="${portraitOf(m.role)}" alt="" />` : '';
              return `<button class="btn-act ${bKind}" style="--b-bg:${m.bg};--b-lip:${m.lip}" data-act="${a}" ${!en ? 'disabled' : ''}>
                <span class="kbd-hint">${idx + 1}</span>
                ${thumb}
                <span class="act-txt"><span>${m.label}</span><span class="cost-tag">${m.costTag}</span></span>
                ${m.role ? (has ? `<span class="own-dot"></span>` : `<span class="bluff-mark">BLEFE</span>`) : ''}
              </button>`;
            }).join('')}
          </div>
        </div>`}
      </section>
    </main>
  </div>${coupModal}${exchModal}${spyModal}${endModal}${renderModals()}`;

  bindEvents();
}

function bindEvents() {
  const nameInp = document.getElementById('on-name-inp');
  if (nameInp) nameInp.oninput = (e) => { ui.nameInput = e.target.value; saveJSON('coup_online_profile_v1', { name: ui.nameInput, avatar: ui.avatar }); };
  const codeInp = document.getElementById('on-code-inp');
  if (codeInp) codeInp.oninput = (e) => { ui.joinCode = e.target.value.toUpperCase(); };

  document.querySelectorAll('[data-pick-ava]').forEach(el => el.onclick = () => {
    audio.click(); ui.avatar = el.dataset.pickAva;
    saveJSON('coup_online_profile_v1', { name: ui.nameInput, avatar: ui.avatar });
    render();
  });
  document.querySelectorAll('[data-create-room]').forEach(el => el.onclick = () => {
    wakeAudio(); audio.click();
    send({ type: 'create_room', name: ui.nameInput || 'ANFITRIÃO', avatar: ui.avatar });
  });
  document.querySelectorAll('[data-join-room]').forEach(el => el.onclick = () => {
    wakeAudio(); audio.click();
    const code = (ui.joinCode || '').trim().toUpperCase();
    if (code.length < 4) { showToast('Digite o código de 4 letras da sala.', true); return; }
    send({ type: 'join_room', code, name: ui.nameInput || 'CONVIDADO', avatar: ui.avatar });
  });
  document.querySelectorAll('[data-copy-invite]').forEach(el => el.onclick = () => {
    audio.click();
    const url = `${location.origin}/?sala=${ui.room.code}`;
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).catch(() => {});
    showToast(`Link copiado: ${url}`);
  });
  document.querySelectorAll('[data-leave-room]').forEach(el => el.onclick = () => { audio.click(); ui.optionsOpen = false; send({ type: 'leave_room' }); });
  document.querySelectorAll('[data-start-online]').forEach(el => el.onclick = () => { wakeAudio(); audio.click(); send({ type: 'start_match' }); });
  document.querySelectorAll('[data-rematch]').forEach(el => el.onclick = () => { audio.click(); send({ type: 'rematch' }); });
  document.querySelectorAll('[data-back-lobby]').forEach(el => el.onclick = () => { audio.click(); ui.optionsOpen = false; send({ type: 'back_to_lobby' }); });

  // Host lobby config toggles
  document.querySelectorAll('[data-cfg-mode]').forEach(el => el.onclick = () => { audio.click(); send({ type: 'update_config', mode: el.dataset.cfgMode }); });
  document.querySelectorAll('[data-cfg-inq]').forEach(el => el.onclick = () => { audio.click(); send({ type: 'update_config', useInquisitor: el.dataset.cfgInq === '1' }); });
  document.querySelectorAll('[data-cfg-bots]').forEach(el => el.onclick = () => { audio.click(); send({ type: 'update_config', botCount: Number(el.dataset.cfgBots) }); });
  document.querySelectorAll('[data-cfg-diff]').forEach(el => el.onclick = () => { audio.click(); send({ type: 'update_config', botDiff: el.dataset.cfgDiff }); });
  document.querySelectorAll('[data-cfg-guess]').forEach(el => el.onclick = () => { audio.click(); send({ type: 'update_config', guessingCoup: el.dataset.cfgGuess === '1' }); });
  document.querySelectorAll('[data-cfg-jok]').forEach(el => el.onclick = () => { audio.click(); send({ type: 'update_config', useJokers: el.dataset.cfgJok === '1' }); });
  document.querySelectorAll('[data-cfg-timer]').forEach(el => el.onclick = () => { audio.click(); send({ type: 'update_config', timerSec: Number(el.dataset.cfgTimer) }); });

  // In-game actions
  document.querySelectorAll('[data-act]').forEach(el => el.onclick = () => {
    const a = el.dataset.act, m = actMetaLocal(ui.G, a);
    audio.click();
    if (m.target) {
      const opps = ui.G.players.filter(p => p.id !== ui.youId && p.cards.some(c => !c.revealed));
      if (opps.length === 1) {
        if (a === 'coup' && ui.G.guessingCoup) { ui.coupTargetId = opps[0].id; render(); }
        else send({ type: 'act', actionType: a, targetId: opps[0].id });
      } else { ui.targeting = a; render(); }
    } else {
      send({ type: 'act', actionType: a });
    }
  });
  document.querySelectorAll('[data-cancel-target]').forEach(el => el.onclick = () => { audio.click(); ui.targeting = null; render(); });
  document.querySelectorAll('[data-target]').forEach(el => el.onclick = () => {
    const a = ui.targeting, tid = el.dataset.target; ui.targeting = null; audio.click();
    if (a === 'coup' && ui.G.guessingCoup) { ui.coupTargetId = tid; render(); }
    else send({ type: 'act', actionType: a, targetId: tid });
  });
  document.querySelectorAll('[data-cancel-coup]').forEach(el => el.onclick = () => { audio.click(); ui.coupTargetId = null; render(); });
  document.querySelectorAll('[data-guess]').forEach(el => el.onclick = () => {
    const tid = ui.coupTargetId, r = el.dataset.guess; ui.coupTargetId = null; audio.click();
    send({ type: 'act', actionType: 'coup', targetId: tid, guessedRole: r });
  });
  document.querySelectorAll('[data-challenge]').forEach(el => el.onclick = () => send({ type: 'challenge' }));
  document.querySelectorAll('[data-pass]').forEach(el => el.onclick = () => send({ type: 'pass' }));
  document.querySelectorAll('[data-block]').forEach(el => el.onclick = () => send({ type: 'block', role: el.dataset.block }));
  document.querySelectorAll('[data-lose]').forEach(el => el.onclick = () => send({ type: 'lose_card', cardId: el.dataset.lose }));
  document.querySelectorAll('[data-continue]').forEach(el => el.onclick = () => send({ type: 'continue' }));
  document.querySelectorAll('[data-taunt]').forEach(el => el.onclick = () => send({ type: 'taunt', kind: el.dataset.taunt }));
  document.querySelectorAll('[data-exch]').forEach(el => el.onclick = () => {
    audio.click();
    const id = el.dataset.exch, k = ui.G.exchange.keepCount;
    if (ui.exchangeSel.includes(id)) ui.exchangeSel = ui.exchangeSel.filter(x => x !== id);
    else if (ui.exchangeSel.length >= k) ui.exchangeSel = [...ui.exchangeSel.slice(1), id];
    else ui.exchangeSel.push(id);
    render();
  });
  document.querySelectorAll('[data-confirm-exch]').forEach(el => el.onclick = () => send({ type: 'exchange_keep', keepIds: ui.exchangeSel }));
  document.querySelectorAll('[data-spy-keep]').forEach(el => el.onclick = () => send({ type: 'spy_decide', forceSwap: false }));
  document.querySelectorAll('[data-spy-swap]').forEach(el => el.onclick = () => send({ type: 'spy_decide', forceSwap: true }));

  // Modals (Skins, Options, Rules, Log)
  document.querySelectorAll('[data-open-rules]').forEach(el => el.onclick = () => { audio.click(); ui.rulesOpen = true; render(); });
  document.querySelectorAll('[data-open-skins]').forEach(el => el.onclick = () => { audio.click(); ui.skinsOpen = true; render(); });
  document.querySelectorAll('[data-open-opt]').forEach(el => el.onclick = () => { audio.click(); ui.optionsOpen = true; render(); });
  document.querySelectorAll('[data-open-log]').forEach(el => el.onclick = () => { audio.click(); ui.logOpen = true; render(); });
  document.querySelectorAll('[data-close-modal]').forEach(el => el.onclick = () => { audio.click(); ui.rulesOpen = ui.skinsOpen = ui.optionsOpen = ui.logOpen = false; render(); });
  document.querySelectorAll('[data-skin-role]').forEach(el => el.onclick = () => { audio.click(); ui.skinRole = el.dataset.skinRole; render(); });
  document.querySelectorAll('[data-set-skin]').forEach(el => el.onclick = () => { audio.click(); ui.skins[ui.skinRole] = el.dataset.setSkin; saveJSON('coup_skins_v2', { skins: ui.skins, deckBack: ui.deckBack }); render(); });
  document.querySelectorAll('[data-set-back]').forEach(el => el.onclick = () => { audio.click(); ui.deckBack = el.dataset.setBack; saveJSON('coup_skins_v2', { skins: ui.skins, deckBack: ui.deckBack }); render(); });
  const saveAu = () => saveJSON('coup_audio_v1', { sfxOn: ui.sfxOn, musicOn: ui.musicOn, ambOn: ui.ambOn, sfxVol: ui.sfxVol, musicVol: ui.musicVol });
  document.querySelectorAll('[data-set-music]').forEach(el => el.onclick = () => { ui.musicOn = el.dataset.setMusic === '1'; saveAu(); if (ui.musicOn) { audio.getCtx(); audio.startMusic(); } render(); });
  document.querySelectorAll('[data-set-sfx]').forEach(el => el.onclick = () => { ui.sfxOn = el.dataset.setSfx === '1'; saveAu(); render(); });
  document.querySelectorAll('[data-set-amb]').forEach(el => el.onclick = () => { ui.ambOn = el.dataset.setAmb === '1'; saveAu(); render(); });
  document.querySelectorAll('[data-set-crt]').forEach(el => el.onclick = () => { ui.crt = el.dataset.setCrt === '1'; render(); });
}

// Keyboard shortcuts (Escape works even inside inputs!)
window.addEventListener('keydown', (e) => {
  if (e.code === 'Escape') {
    if (ui.rulesOpen || ui.skinsOpen || ui.optionsOpen || ui.logOpen) { ui.rulesOpen = ui.skinsOpen = ui.optionsOpen = ui.logOpen = false; render(); return; }
    if (ui.targeting || ui.coupTargetId) { ui.targeting = null; ui.coupTargetId = null; render(); return; }
  }
  if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
  if (ui.screen !== 'playing' || !ui.G || ui.rulesOpen || ui.skinsOpen || ui.optionsOpen || ui.logOpen) return;
  const k = (e.key || '').toLowerCase();
  if (e.code === 'Space') { const b = document.querySelector('[data-continue]'); if (b) { e.preventDefault(); b.click(); } }
  else if (k === 'd') { const b = document.querySelector('[data-challenge]'); if (b) { e.preventDefault(); b.click(); } }
  else if (k === 'a') { const b = document.querySelector('[data-pass]'); if (b) { e.preventDefault(); b.click(); } }
  else if (/^[1-8]$/.test(k)) { const btns = document.querySelectorAll('[data-act]'); const b = btns[Number(k) - 1]; if (b && !b.disabled) { e.preventDefault(); b.click(); } }
});

render();
connectWS();
