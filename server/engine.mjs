// ============================================================================
// COUP: A CORTE DA TRAIÇÃO — AUTHORITATIVE MULTIPLAYER ENGINE (ESM)
// Zero DOM dependencies. Single source of truth for rules, AI, and anti-cheat views.
// ============================================================================

export const BASE_ROLES = ['duke', 'assassin', 'captain', 'ambassador', 'contessa'];
export const INQ_ROLES  = ['duke', 'assassin', 'captain', 'inquisitor', 'contessa'];
export const ALL_ROLES  = ['duke', 'assassin', 'captain', 'ambassador', 'contessa', 'inquisitor'];

export const ROLE_META = {
  duke:       { name:'DUQUE',      short:'DUQ', hue:'#9b66d9', lip:'#5f3596', act:'Taxar +3 moedas',          blk:'Bloqueia Ajuda Externa' },
  assassin:   { name:'ASSASSINO',  short:'ASS', hue:'#fe5f55', lip:'#a62d26', act:'Pagar 3 e eliminar carta', blk:'Nenhuma' },
  captain:    { name:'CAPITÃO',    short:'CAP', hue:'#009dff', lip:'#005c99', act:'Extorquir +2 de um rival', blk:'Bloqueia Extorsão' },
  ambassador: { name:'EMBAIXADOR', short:'EMB', hue:'#38a86b', lip:'#216e43', act:'Trocar 2 cartas no monte', blk:'Bloqueia Extorsão' },
  contessa:   { name:'CONDESSA',   short:'CON', hue:'#f0b933', lip:'#997214', act:'Nenhuma ação ativa',       blk:'Bloqueia Assassino' },
  inquisitor: { name:'INQUISIDOR', short:'INQ', hue:'#22a8ba', lip:'#126c78', act:'Trocar 1 carta ou Espiar', blk:'Bloqueia Extorsão' },
};

export const ROLE_VAL = { duke:5, captain:4, assassin:4, inquisitor:4, contessa:3, ambassador:2 };

export const COURT_JOKERS = [
  { id:'bounty',    name:'CAÇADOR DE MENTIRAS', desc:'Acertar um DUVIDO concede +2 moedas.' },
  { id:'richDuke',  name:'COFRE REAL',          desc:'Duque rende +4 moedas.' },
  { id:'cheapCoup', name:'GOLPE RELÂMPAGO',     desc:'Golpe de Estado custa -1 moeda.' },
  { id:'cheapAss',  name:'LÂMINA FRIA',         desc:'Assassino custa 2 moedas.' },
  { id:'refund',    name:'SEGUNDA CHANCE',      desc:'Errar palpite no Golpe devolve 2 moedas.' },
];

export const GAME_MODES = {
  classic: { id:'classic', name:'clássico',     title:'CORTE CLÁSSICA',  desc:'Regras completas de Coup' },
  blitz:   { id:'blitz',   name:'duelo rápido', title:'DUELO RELÂMPAGO', desc:'4 moedas iniciais · Golpe 5 (obrig. 8+)' },
  bluff:   { id:'bluff',   name:'só blefe',     title:'CORTE CEGA',      desc:'Blefe aceito +1 moeda · DUVIDO certo +2' },
};

export const BOT_PRESETS = [
  { name:'BARÃO VEX',   arch:'bluffer',    avatar:'BARÃO VEX' },
  { name:'DONA NIRA',   arch:'skeptic',    avatar:'DONA NIRA' },
  { name:'MAGNUS IX',   arch:'calculator', avatar:'MAGNUS IX' },
  { name:'CORVO',       arch:'aggressive', avatar:'CORVO' },
  { name:'CONDE SILAS', arch:'cold',       avatar:'CONDE SILAS' },
];

export const BOT_DIFFS = {
  casual:   { label:'casual',     chal:0.65, bluff:0.78, mem:0.55, agg:0.75 },
  court:    { label:'corte',      chal:1.00, bluff:1.00, mem:1.00, agg:1.00 },
  ruthless: { label:'implacável', chal:1.28, bluff:1.12, mem:1.18, agg:1.18 },
};

export const WEIGHTS = {
  bluffer:    { bluff:0.50, blkBluff:0.42, chal:0.20, agg:0.55, mem:0.65 },
  skeptic:    { bluff:0.20, blkBluff:0.24, chal:0.42, agg:0.50, mem:0.85 },
  calculator: { bluff:0.26, blkBluff:0.28, chal:0.24, agg:0.85, mem:0.98 },
  aggressive: { bluff:0.34, blkBluff:0.24, chal:0.30, agg:0.95, mem:0.74 },
  cold:       { bluff:0.22, blkBluff:0.32, chal:0.18, agg:0.70, mem:0.88 },
};

export const RIVAL_PASSIVES = {
  'BARÃO VEX':   { name:'BLEFE DOURADO', desc:'Ganha +1 moeda sempre que um blefe seu passa sem ser contestado.' },
  'DONA NIRA':   { name:'OLHO CLÍNICO',  desc:'Ganha +1 moeda sempre que acerta um DUVIDO!.' },
  'MAGNUS IX':   { name:'COFRE PESSOAL', desc:'Começa toda partida com +1 moeda extra.' },
  'CORVO':       { name:'GOLPE LETAL',   desc:'Seu Golpe de Estado custa 1 moeda a menos (mínimo 4).' },
  'CONDE SILAS': { name:'MÃO DE FERRO',  desc:'Ganha +1 moeda sempre que bloqueia uma ação com sucesso.' },
};

const RIVAL_TAUNTS = {
  'BARÃO VEX':   { targeted:['Ousado atacar a mim, hein?','Belo truque. Vamos ver se segura.'], caught:['Hahaha! Eu sabia que era teatro!','Peguei no pulo!'], gotCaught:['Tsc... essa você leu bem.','Aplausos. Dessa vez me pegou.'] },
  'DONA NIRA':   { targeted:['Anotado. Não se esqueça disso.','Estou de olho em cada moeda.'], caught:['Exatamente como eu desconfiava.','Nunca minta para Dona Nira.'], gotCaught:['Hmph... admito que foi esperto.','Subestimei essa leitura.'] },
  'MAGNUS IX':   { targeted:['Cálculo arriscado.','Isso vai custar caro no próximo turno.'], caught:['A matemática nunca mente.','Erro tático grave.'], gotCaught:['Variável fora da curva...','Preciso recalcular.'] },
  'CORVO':       { targeted:['Marcou meu nome no lugar errado.','Agora é pessoal.'], caught:['Caiu na armadilha!','Menos uma carta.'], gotCaught:['Droga... boa jogada.','Ainda tenho lâmina pra você.'] },
  'CONDE SILAS': { targeted:['Interessante. Não esqueço.','Cada golpe tem troco.'], caught:['Previsível demais.','Um deslize fatal.'], gotCaught:['Touché.','Você mereceu essa.'] },
};

const shuffle = (a) => {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
};
const pick = (a) => a[Math.floor(Math.random() * a.length)];

export const byId = (G, id) => G.players.find(p => p.id === id);
export const aliveCards = (p) => p.cards.filter(c => !c.revealed);
export const isAlive = (p) => Boolean(p && aliveCards(p).length > 0);
export const hasRole = (p, r) => aliveCards(p).some(c => c.role === r);

export function copiesPerRole(playerCount) {
  if (playerCount <= 2) return 2;
  if (playerCount <= 5) return 3;
  if (playerCount <= 8) return 4;
  return 5;
}

export function activeRoles(G) {
  return G.useInquisitor ? INQ_ROLES : BASE_ROLES;
}

export function mandatoryCoupAt(G) {
  return G.mode === 'blitz' ? 8 : 10;
}

export function coupCost(G, actor = null) {
  let c = G.mode === 'blitz' ? 5 : 7;
  if (G.joker && G.joker.id === 'cheapCoup') c -= 1;
  if (G.rivalPassives && actor && actor.isBot && actor.name === 'CORVO') c -= 1;
  return Math.max(4, c);
}

export function assCost(G) {
  return (G.joker && G.joker.id === 'cheapAss') ? 2 : 3;
}

export function taxGain(G) {
  return (G.joker && G.joker.id === 'richDuke') ? 4 : 3;
}

export function actMeta(G, type) {
  const blkSteal = G.useInquisitor ? ['captain', 'inquisitor'] : ['captain', 'ambassador'];
  return {
    income:      { label:'Renda',      costTag:'+1',             cost:0,           target:false, role:null,         blockBy:[],           bg:'#48565d', lip:'#2a3236' },
    foreign_aid: { label:'Ajuda',      costTag:'+2',             cost:0,           target:false, role:null,         blockBy:['duke'],     bg:'#48565d', lip:'#2a3236' },
    coup:        { label:'Golpe',      costTag:`-${coupCost(G)}`,cost:coupCost(G), target:true,  role:null,         blockBy:[],           bg:'#f0b933', lip:'#997214' },
    tax:         { label:'Duque',      costTag:`+${taxGain(G)}`, cost:0,           target:false, role:'duke',       blockBy:[],           bg:'#9b66d9', lip:'#5f3596' },
    assassinate: { label:'Assassino',  costTag:`-${assCost(G)}`, cost:assCost(G),  target:true,  role:'assassin',   blockBy:['contessa'], bg:'#fe5f55', lip:'#a62d26' },
    steal:       { label:'Capitão',    costTag:'+2',             cost:0,           target:true,  role:'captain',    blockBy:blkSteal,     bg:'#009dff', lip:'#005c99' },
    exchange:    G.useInquisitor
      ? { label:'Inquisidor', costTag:'Troca 1', cost:0, target:false, role:'inquisitor', blockBy:[], bg:'#22a8ba', lip:'#126c78' }
      : { label:'Embaixador', costTag:'Troca 2', cost:0, target:false, role:'ambassador', blockBy:[], bg:'#38a86b', lip:'#216e43' },
    investigate: { label:'Inquisidor', costTag:'Espiar',         cost:0,           target:true,  role:'inquisitor', blockBy:[],           bg:'#22a8ba', lip:'#126c78' },
  }[type];
}

export function costOf(G, type, actor = null) {
  if (type === 'coup') return coupCost(G, actor);
  if (type === 'assassinate') return assCost(G);
  return 0;
}

function emit(G, ev) { G.events.push(ev); }
export function drainEvents(G) { const e = G.events; G.events = []; return e; }

function addLog(G, text, tone = 'neutral') {
  G.logs.unshift({ id: G.nextLog++, turn: G.turn, text, tone });
  if (G.logs.length > 60) G.logs.pop();
}

function clearStatuses(G) { G.players.forEach(p => { p.status = ''; }); }

function recordClaim(G, pid, role) {
  if (!role) return;
  if (!G.mem.claimed[pid]) G.mem.claimed[pid] = [];
  if (!G.mem.claimed[pid].includes(role)) G.mem.claimed[pid].push(role);
}
function removeClaim(G, pid, role) {
  if (!G.mem.claimed[pid]) return;
  G.mem.claimed[pid] = G.mem.claimed[pid].filter(r => r !== role);
}
function clearSpy(G, targetId, cardId = null) {
  for (const viewerId of Object.keys(G.mem.spiedBy)) {
    const info = G.mem.spiedBy[viewerId][targetId];
    if (info && (!cardId || info.cardId === cardId)) delete G.mem.spiedBy[viewerId][targetId];
  }
}

export function revealedCounts(G) {
  const c = {};
  for (const p of G.players) for (const x of p.cards) if (x.revealed) c[x.role] = (c[x.role] || 0) + 1;
  return c;
}

export function validTargets(G, actorId, type) {
  const m = actMeta(G, type);
  if (!m || !m.target) return [];
  return G.players.filter(p => p.id !== actorId && isAlive(p));
}

export function canAct(G, actor, type) {
  if (!actor || !isAlive(actor)) return false;
  if (type === 'investigate' && !G.useInquisitor) return false;
  if (actor.coins >= mandatoryCoupAt(G)) return type === 'coup';
  const m = actMeta(G, type);
  if (!m || actor.coins < costOf(G, type, actor)) return false;
  if (m.target && validTargets(G, actor.id, type).length === 0) return false;
  return true;
}

export function eligChal(G) {
  if (G.phase === 'ACTION_CHALLENGE' && G.pendingAction) {
    return G.players.filter(p => isAlive(p) && p.id !== G.pendingAction.actorId && !G.passedIds.includes(p.id));
  }
  if (G.phase === 'BLOCK_CHALLENGE' && G.pendingBlock) {
    return G.players.filter(p => isAlive(p) && p.id !== G.pendingBlock.blockerId && !G.passedIds.includes(p.id));
  }
  return [];
}

export function eligBlk(G) {
  if (G.phase !== 'BLOCK_WINDOW' || !G.pendingAction) return [];
  const { type, actorId, targetId } = G.pendingAction;
  const roles = actMeta(G, type).blockBy;
  if (!roles.length) return [];
  return G.players.filter(p => isAlive(p) && p.id !== actorId && (!targetId || p.id === targetId) && !G.passedIds.includes(p.id));
}

// ============================================================================
// CREATE MATCH (2–10 PLAYERS: HUMANS + OPTIONAL BOTS)
// ============================================================================
export function createMatch(humanMembers, cfg = {}) {
  const mode = GAME_MODES[cfg.mode] ? cfg.mode : 'classic';
  const useInq = Boolean(cfg.useInquisitor);
  const useJok = mode === 'blitz' ? true : Boolean(cfg.useJokers);
  const guessingCoup = cfg.guessingCoup !== false; // default true
  const botDiff = BOT_DIFFS[cfg.botDiff] ? cfg.botDiff : 'court';
  const rivalPassives = botDiff !== 'casual';
  const maxBots = Math.max(0, Math.min(5, 10 - humanMembers.length));
  const botCount = Math.max(0, Math.min(maxBots, Number(cfg.botCount) || 0));

  const totalPlayers = humanMembers.length + botCount;
  if (totalPlayers < 2) throw new Error('Mínimo de 2 jogadores para iniciar.');

  const roles = useInq ? INQ_ROLES : BASE_ROLES;
  const copies = copiesPerRole(totalPlayers);
  let cid = 1;
  const deck = [];
  for (const r of roles) for (let i = 0; i < copies; i++) deck.push({ id:`c-${r}-${cid++}`, role:r, revealed:false });
  const shuf = shuffle(deck);

  const baseCoins = mode === 'blitz' ? 4 : 2;
  const botPresets = shuffle(BOT_PRESETS).slice(0, botCount);

  const players = [
    ...humanMembers.map(m => ({
      id: m.id, name: m.name, isBot: false, avatar: m.avatar || 'BARÃO VEX',
      title: m.title || '', arch: null, coins: baseCoins,
      cards: [shuf.pop(), shuf.pop()], speech: '', status: '', connected: m.connected !== false,
    })),
    ...botPresets.map((b, i) => ({
      id: `bot-${i + 1}`, name: b.name, isBot: true, avatar: b.avatar,
      title: '', arch: b.arch,
      coins: baseCoins + (rivalPassives && b.name === 'MAGNUS IX' ? 1 : 0),
      cards: [shuf.pop(), shuf.pop()], speech: '', status: '', connected: true,
    })),
  ];

  const firstIdx = Math.floor(Math.random() * players.length);
  const starter = players[firstIdx];
  const spiedBy = {};
  players.forEach(p => { spiedBy[p.id] = {}; });

  const G = {
    players, deck: shuf, curIdx: firstIdx, turn: 1, phase: 'ACTION_SELECT',
    pendingAction: null, pendingBlock: null, passedIds: [],
    showdown: null, coupShowdown: null, beat: null, loss: null, exchange: null, spyState: null,
    mode, useInquisitor: useInq, useJokers: useJok, guessingCoup, botDiff, rivalPassives,
    copiesPerRole: copies,
    joker: useJok ? pick(COURT_JOKERS) : null,
    jokerLeft: mode === 'blitz' ? 2 : 3,
    mem: { claimed: {}, botBluff: {}, spiedBy, botSus: {}, botGrudge: {} },
    duel: players.length === 2, winnerId: null,
    logs: [
      { id: 2, turn: 1, text: `Sorteio da mesa: ${starter.name} começa jogando.`, tone: 'coup' },
      { id: 1, turn: 1, text: `${GAME_MODES[mode].title} · ${useInq ? 'Inquisidor' : 'Embaixador'} · ${copies}x/papel (${roles.length * copies} cartas).`, tone: 'neutral' },
    ],
    nextLog: 3,
    events: [
      { type: 'sfx', name: 'shuffle' },
      { type: 'sfx', name: 'deal', count: Math.min(5, players.length) },
      { type: 'banner', title: 'SORTEIO DA MESA', sub: `${starter.name} começa jogando`, tone: 'gold' },
    ],
    phaseStartedAt: Date.now(),
  };
  return G;
}

// ============================================================================
// STATE TRANSITIONS
// ============================================================================
export function setSpeech(G, pid, text) {
  const p = byId(G, pid);
  if (!p || !text) return;
  p.speech = String(text).slice(0, 64);
  emit(G, { type: 'sfx', name: 'botVoice', arch: p.arch || 'cold' });
}

function botReact(G, bot, kind) {
  if (!bot || !bot.isBot || !isAlive(bot)) return;
  const pack = RIVAL_TAUNTS[bot.name];
  if (pack && pack[kind]) setSpeech(G, bot.id, pick(pack[kind]));
}

export function advanceTurn(G) {
  clearStatuses(G);
  const alive = G.players.filter(isAlive);
  if (alive.length <= 1) {
    const w = alive[0] || G.players[0];
    G.phase = 'GAME_OVER';
    G.winnerId = w.id;
    G.pendingAction = G.pendingBlock = G.showdown = G.coupShowdown = G.beat = G.loss = G.exchange = G.spyState = null;
    addLog(G, `${w.name} venceu a partida!`, 'win');
    emit(G, { type: 'sfx', name: 'win' });
    emit(G, { type: 'confetti' });
    emit(G, { type: 'banner', title: `${w.name} VENCEU`, sub: 'A corte pertence ao vencedor.', tone: 'gold' });
    G.phaseStartedAt = Date.now();
    return;
  }
  if (alive.length === 2 && !G.duel && G.players.length > 2) {
    G.duel = true;
    addLog(G, `DUELO FINAL: ${alive[0].name} vs ${alive[1].name}.`, 'coup');
    emit(G, { type: 'sfx', name: 'duel' });
    emit(G, { type: 'shake', big: true });
    emit(G, { type: 'burst', color: '#f0b933', count: 38 });
    emit(G, { type: 'banner', title: 'DUELO FINAL', sub: `${alive[0].name} vs ${alive[1].name}`, tone: 'gold' });
  }
  if (G.useJokers) {
    G.jokerLeft--;
    if (G.jokerLeft <= 0) {
      const others = COURT_JOKERS.filter(j => !G.joker || j.id !== G.joker.id);
      G.joker = pick(others);
      G.jokerLeft = G.mode === 'blitz' ? 2 : 3;
      addLog(G, `Curinga da Corte: ${G.joker.name} — ${G.joker.desc}`, 'joker');
      emit(G, { type: 'sfx', name: 'joker' });
      emit(G, { type: 'banner', title: G.joker.name, sub: G.joker.desc, tone: 'gold' });
    }
  }
  let n = (G.curIdx + 1) % G.players.length, tries = 0;
  while (!isAlive(G.players[n]) && tries < G.players.length) { n = (n + 1) % G.players.length; tries++; }
  G.curIdx = n;
  G.turn++;
  G.phase = 'ACTION_SELECT';
  G.pendingAction = G.pendingBlock = G.showdown = G.coupShowdown = G.beat = G.loss = G.exchange = G.spyState = null;
  G.passedIds = [];
  G.players.forEach(p => { p.speech = ''; });
  G.phaseStartedAt = Date.now();
  const nextP = G.players[G.curIdx];
  if (nextP && !nextP.isBot) emit(G, { type: 'yourTurn', playerId: nextP.id });
}

function enterBeat(G, title, sub, role = null) {
  G.phase = 'ACTION_BEAT';
  G.beat = { title, sub, role };
  G.phaseStartedAt = Date.now();
}

function enterLoss(G, pid, reason, nextStep) {
  const p = byId(G, pid), live = aliveCards(p);
  if (!live.length) { resumeLoss(G, nextStep); return; }
  G.phase = 'LOSE_INFLUENCE';
  G.loss = { playerId: pid, reason, nextStep };
  G.phaseStartedAt = Date.now();
  if (live.length === 1) { resolveLoss(G, pid, live[0].id); }
}

export function resolveLoss(G, actorId, cardId) {
  if (G.phase !== 'LOSE_INFLUENCE' || !G.loss || G.loss.playerId !== actorId) return false;
  const { playerId, nextStep } = G.loss;
  const p = byId(G, playerId), card = p && p.cards.find(c => c.id === cardId && !c.revealed);
  if (!card) return false;
  card.revealed = true;
  G.loss = null;
  removeClaim(G, playerId, card.role);
  clearSpy(G, playerId, card.id);
  emit(G, { type: 'flip', cardId: card.id });
  const elim = !isAlive(p), rn = ROLE_META[card.role].name;
  addLog(G, elim ? `${p.name} revelou ${rn} e caiu fora.` : `${p.name} perdeu ${rn}.`, 'death');
  if (elim) {
    emit(G, { type: 'sfx', name: 'elim' });
    emit(G, { type: 'shake', big: true });
    emit(G, { type: 'burst', color: '#fe5f55', count: 40 });
    emit(G, { type: 'banner', title: `${p.name} ELIMINADO`, sub: `Última carta: ${rn}`, tone: 'red' });
  } else {
    emit(G, { type: 'sfx', name: 'flip' });
  }
  if (G.players.filter(isAlive).length <= 1) { advanceTurn(G); return true; }
  resumeLoss(G, nextStep);
  return true;
}

function resumeLoss(G, step) {
  if (step === 'NEXT_TURN') { advanceTurn(G); return; }
  if (step === 'TO_BLOCK_WINDOW') {
    if (!G.pendingAction) { advanceTurn(G); return; }
    const act = byId(G, G.pendingAction.actorId);
    if (!act || !isAlive(act)) { advanceTurn(G); return; }
    if (G.pendingAction.targetId && !isAlive(byId(G, G.pendingAction.targetId))) { advanceTurn(G); return; }
    clearStatuses(G);
    G.phase = 'BLOCK_WINDOW';
    G.passedIds = [];
    G.phaseStartedAt = Date.now();
    return;
  }
  if (step === 'EXECUTE_ACTION') { executeAction(G); return; }
  advanceTurn(G);
}

export function executeAction(G) {
  if (!G.pendingAction) { advanceTurn(G); return; }
  const { type, actorId, targetId } = G.pendingAction, actor = byId(G, actorId);
  if (!actor || !isAlive(actor)) { advanceTurn(G); return; }

  if (type === 'income') {
    actor.coins += 1;
    emit(G, { type: 'sfx', name: 'coins', count: 1 });
    emit(G, { type: 'coins', fromId: 'treasury', toId: actorId, count: 1 });
    enterBeat(G, `${actor.name} +1`, 'Renda recolhida do Tesouro.');
    return;
  }
  if (type === 'foreign_aid') {
    actor.coins += 2;
    emit(G, { type: 'sfx', name: 'coins', count: 2 });
    emit(G, { type: 'coins', fromId: 'treasury', toId: actorId, count: 2 });
    addLog(G, `${actor.name} recebeu +2 (Ajuda Externa).`);
    enterBeat(G, `${actor.name} +2`, 'Ajuda Externa passou sem bloqueio.');
    return;
  }
  if (type === 'tax') {
    const g = taxGain(G);
    actor.coins += g;
    emit(G, { type: 'sfx', name: 'coins', count: g });
    emit(G, { type: 'coins', fromId: 'treasury', toId: actorId, count: g });
    addLog(G, `${actor.name} taxou +${g} com Duque.`);
    enterBeat(G, `${actor.name} +${g}`, 'Taxa do Duque recolhida.', 'duke');
    return;
  }
  if (type === 'steal') {
    const t = byId(G, targetId);
    if (!t || !isAlive(t)) { advanceTurn(G); return; }
    const amt = Math.min(2, t.coins);
    t.coins -= amt; actor.coins += amt;
    if (amt > 0) {
      emit(G, { type: 'sfx', name: 'coins', count: amt });
      emit(G, { type: 'coins', fromId: t.id, toId: actorId, count: amt });
    }
    addLog(G, `${actor.name} extorquiu ${amt} moeda(s) de ${t.name}.`);
    enterBeat(G, `${actor.name} +${amt}`, `Extorsão sobre ${t.name}.`, 'captain');
    return;
  }
  if (type === 'assassinate') {
    const t = byId(G, targetId);
    if (!t || !isAlive(t)) { advanceTurn(G); return; }
    emit(G, { type: 'sfx', name: 'coup' });
    emit(G, { type: 'shake', big: true });
    addLog(G, `${actor.name} assassinou uma carta de ${t.name}!`, 'death');
    enterLoss(G, t.id, `Assassinato de ${actor.name}`, 'NEXT_TURN');
    return;
  }
  if (type === 'exchange') {
    const exRole = G.useInquisitor ? 'inquisitor' : 'ambassador';
    const drawN = G.useInquisitor ? 1 : 2;
    const drawn = [];
    for (let i = 0; i < drawN && G.deck.length; i++) drawn.push(G.deck.pop());
    if (!drawn.length) {
      addLog(G, `${actor.name} tentou trocar, mas o monte estava vazio.`);
      enterBeat(G, 'MONTE VAZIO', 'Sem cartas no monte para trocar.', exRole);
      return;
    }
    G.phase = 'AMBASSADOR_EXCHANGE';
    G.exchange = { playerId: actorId, drawn, keepCount: aliveCards(actor).length, role: exRole };
    G.phaseStartedAt = Date.now();
    emit(G, { type: 'sfx', name: 'shuffle' });
    addLog(G, `${actor.name} consulta o baralho (${ROLE_META[exRole].name}, compra ${drawn.length}).`);
    return;
  }
  if (type === 'investigate') {
    const t = byId(G, targetId);
    if (!t || !isAlive(t)) { advanceTurn(G); return; }
    const card = pick(aliveCards(t));
    emit(G, { type: 'sfx', name: 'spy' });
    if (!actor.isBot) {
      G.phase = 'INQUISITOR_SPY';
      G.spyState = { actorId, targetId: t.id, card };
      G.phaseStartedAt = Date.now();
      addLog(G, `${actor.name} espiou uma carta secreta de ${t.name}.`, 'spy');
    } else {
      const swap = G.deck.length > 0 && ROLE_VAL[card.role] >= 4 && Math.random() < 0.55;
      if (swap) {
        const idx = t.cards.findIndex(c => c.id === card.id);
        G.deck = shuffle([...G.deck, { ...card, revealed: false }]);
        t.cards[idx] = G.deck.pop();
        clearSpy(G, t.id, card.id);
        removeClaim(G, t.id, card.role);
        addLog(G, `${actor.name} espiou ${t.name} e forçou troca.`, 'spy');
        enterBeat(G, 'TROCA FORÇADA', `${actor.name} obrigou ${t.name} a devolver a carta.`, 'inquisitor');
      } else {
        G.mem.spiedBy[actor.id][t.id] = { cardId: card.id, role: card.role };
        addLog(G, `${actor.name} espiou ${t.name} e manteve a carta.`, 'spy');
        enterBeat(G, 'CARTA ESPIADA', `${actor.name} examinou ${t.name} e devolveu a carta.`, 'inquisitor');
      }
    }
  }
}

export function resolveSpy(G, actorId, forceSwap) {
  if (G.phase !== 'INQUISITOR_SPY' || !G.spyState || G.spyState.actorId !== actorId) return false;
  const { targetId, card } = G.spyState;
  const actor = byId(G, actorId), t = byId(G, targetId);
  G.spyState = null;
  if (!t || !isAlive(t)) { advanceTurn(G); return true; }
  if (forceSwap && G.deck.length > 0) {
    const idx = t.cards.findIndex(c => c.id === card.id);
    if (idx >= 0) {
      G.deck = shuffle([...G.deck, { ...card, revealed: false }]);
      t.cards[idx] = G.deck.pop();
    }
    clearSpy(G, t.id, card.id);
    removeClaim(G, t.id, card.role);
    emit(G, { type: 'sfx', name: 'shuffle' });
    addLog(G, `${actor.name} forçou ${t.name} a trocar a carta espiada.`, 'spy');
    enterBeat(G, 'TROCA FORÇADA', `${t.name} recebeu uma nova carta do monte.`, 'inquisitor');
  } else {
    G.mem.spiedBy[actorId][t.id] = { cardId: card.id, role: card.role };
    addLog(G, `${actor.name} espiou ${t.name} e manteve a carta.`, 'spy');
    enterBeat(G, 'SEGREDO MANTIDO', `${actor.name} devolveu a carta a ${t.name}.`, 'inquisitor');
  }
  return true;
}

export function declareAction(G, actorId, type, targetId = null, guessedRole = null) {
  if (G.phase !== 'ACTION_SELECT') return false;
  const actor = G.players[G.curIdx];
  if (!actor || actor.id !== actorId || !canAct(G, actor, type)) return false;
  const m = actMeta(G, type), target = targetId ? byId(G, targetId) : null;
  if (m.target && (!target || !isAlive(target) || target.id === actor.id)) return false;
  if (type === 'coup' && G.guessingCoup && !activeRoles(G).includes(guessedRole)) return false;

  clearStatuses(G);
  actor.coins -= costOf(G, type, actor);
  G.pendingAction = { type, actorId, targetId, claimedRole: m.role, guessedRole };
  G.pendingBlock = null; G.passedIds = [];
  G.showdown = G.coupShowdown = G.beat = null;
  G.phaseStartedAt = Date.now();

  emit(G, { type: 'sfx', name: 'slam' });
  if (m.role) emit(G, { type: 'sfx', name: 'roleCast', role: m.role });
  if (targetId) {
    const bCol = type === 'coup' ? '#e8b13a' : type === 'assassinate' ? '#e2452b' : type === 'steal' ? '#009dff' : '#22a8ba';
    emit(G, { type: 'beam', fromId: actorId, toId: targetId, color: bCol });
    if (target && target.isBot && !actor.isBot) {
      G.mem.botGrudge[target.id] = Math.min(3, (G.mem.botGrudge[target.id] || 0) + (type === 'coup' || type === 'assassinate' ? 2 : 1));
      if (Math.random() < 0.7) botReact(G, target, 'targeted');
    }
  }

  if (type === 'income') {
    addLog(G, `${actor.name} pegou Renda (+1).`);
    executeAction(G);
    return true;
  }

  if (type === 'coup') {
    if (!G.guessingCoup) {
      // Classic Coup (no guess)
      emit(G, { type: 'sfx', name: 'coup' });
      emit(G, { type: 'shake', big: true });
      emit(G, { type: 'burst', color: '#f0b933', count: 44 });
      addLog(G, `GOLPE DE ESTADO: ${actor.name} atingiu ${target.name}!`, 'coup');
      emit(G, { type: 'banner', title: 'GOLPE DE ESTADO', sub: `${actor.name} golpeou ${target.name}`, tone: 'gold' });
      enterLoss(G, target.id, `Golpe de Estado de ${actor.name}`, 'NEXT_TURN');
      return true;
    }
    // House Rule: Guessing Coup d'Etat!
    const gn = ROLE_META[guessedRole].name;
    const match = target.cards.find(c => !c.revealed && c.role === guessedRole);
    if (match) {
      G.phase = 'COUP_SHOWDOWN';
      G.coupShowdown = { actorId, targetId: target.id, guessedRole, hit: true, hitCardId: match.id, summary: `${target.name} realmente tinha ${gn}. Carta eliminada!` };
      emit(G, { type: 'sfx', name: 'coup' });
      emit(G, { type: 'shake', big: true });
      emit(G, { type: 'burst', color: '#f0b933', count: 48 });
      addLog(G, `GOLPE CERTEIRO: ${actor.name} adivinhou ${gn} de ${target.name}!`, 'coup');
      emit(G, { type: 'banner', title: 'GOLPE CERTEIRO!', sub: `${actor.name} acertou ${gn} em ${target.name}`, tone: 'gold' });
    } else {
      let ref = '';
      if (G.joker && G.joker.id === 'refund') {
        actor.coins += 2;
        emit(G, { type: 'sfx', name: 'coins', count: 2 });
        emit(G, { type: 'coins', fromId: 'treasury', toId: actor.id, count: 2 });
        ref = ' (+2 moedas devolvidas pela Segunda Chance!)';
      }
      G.phase = 'COUP_SHOWDOWN';
      G.coupShowdown = { actorId, targetId: target.id, guessedRole, hit: false, hitCardId: null, summary: `${target.name} NÃO tinha ${gn}. Golpe falhou.${ref}` };
      emit(G, { type: 'sfx', name: 'miss' });
      addLog(G, `GOLPE ERROU: ${actor.name} chutou ${gn} em ${target.name}.${ref}`, 'miss');
      emit(G, { type: 'banner', title: 'GOLPE ERROU', sub: `${target.name} não tinha ${gn}`, tone: 'blue' });
    }
    return true;
  }

  if (type === 'foreign_aid') {
    addLog(G, `${actor.name} pediu Ajuda Externa (+2).`);
    G.phase = 'BLOCK_WINDOW';
    return true;
  }

  recordClaim(G, actorId, m.role);
  addLog(G, `${actor.name} declarou ${ROLE_META[m.role].name}${target ? ` em ${target.name}` : ''}.`);
  G.phase = 'ACTION_CHALLENGE';
  return true;
}

export function continueCoup(G) {
  if (G.phase !== 'COUP_SHOWDOWN' || !G.coupShowdown) return false;
  const { targetId, hit, hitCardId, guessedRole } = G.coupShowdown;
  G.coupShowdown = null;
  if (!hit || !hitCardId) { advanceTurn(G); return true; }
  const target = byId(G, targetId), card = target && target.cards.find(c => c.id === hitCardId);
  if (card) { card.revealed = true; emit(G, { type: 'flip', cardId: card.id }); }
  removeClaim(G, targetId, guessedRole);
  clearSpy(G, targetId, hitCardId);
  const elim = !isAlive(target), rn = ROLE_META[guessedRole].name;
  addLog(G, elim ? `${target.name} perdeu ${rn} e foi eliminado.` : `${target.name} perdeu ${rn} no Golpe.`, 'death');
  if (elim) {
    emit(G, { type: 'sfx', name: 'elim' });
    emit(G, { type: 'shake', big: true });
    emit(G, { type: 'burst', color: '#fe5f55', count: 44 });
    emit(G, { type: 'banner', title: `${target.name} ELIMINADO`, sub: `Última carta: ${rn}`, tone: 'red' });
  }
  advanceTurn(G);
  return true;
}

export function passWindow(G, pid) {
  if (!['ACTION_CHALLENGE', 'BLOCK_WINDOW', 'BLOCK_CHALLENGE'].includes(G.phase)) return false;
  const elig = G.phase === 'BLOCK_WINDOW' ? eligBlk(G) : eligChal(G);
  if (!elig.some(p => p.id === pid)) return false;
  if (!G.passedIds.includes(pid)) G.passedIds.push(pid);
  const pl = byId(G, pid);
  if (pl) { pl.status = 'pass'; emit(G, { type: 'sfx', name: 'pass' }); }

  if (G.phase === 'ACTION_CHALLENGE' && eligChal(G).length === 0) {
    const actor = byId(G, G.pendingAction.actorId);
    if (actor && G.pendingAction.claimedRole && !hasRole(actor, G.pendingAction.claimedRole)) {
      const vexPass = (G.rivalPassives && actor.isBot && actor.name === 'BARÃO VEX') ? 1 : 0;
      const bCoin = (G.mode === 'bluff' ? 1 : 0) + vexPass;
      if (bCoin > 0) {
        actor.coins += bCoin;
        emit(G, { type: 'sfx', name: 'coins', count: bCoin });
        emit(G, { type: 'coins', fromId: 'treasury', toId: actor.id, count: bCoin });
        addLog(G, vexPass ? `BLEFE DOURADO: ${actor.name} ganhou +${bCoin} moeda pelo blefe!` : `${actor.name}: +${bCoin} moeda por blefe aceito!`, 'win');
      }
    }
    if (actMeta(G, G.pendingAction.type).blockBy.length > 0) {
      if (G.pendingAction.targetId && !isAlive(byId(G, G.pendingAction.targetId))) { advanceTurn(G); return true; }
      clearStatuses(G);
      G.phase = 'BLOCK_WINDOW';
      G.passedIds = [];
      G.phaseStartedAt = Date.now();
    } else {
      executeAction(G);
    }
  } else if (G.phase === 'BLOCK_WINDOW' && eligBlk(G).length === 0) {
    executeAction(G);
  } else if (G.phase === 'BLOCK_CHALLENGE' && eligChal(G).length === 0) {
    const blk = byId(G, G.pendingBlock.blockerId), role = G.pendingBlock.claimedRole;
    if (blk && !hasRole(blk, role)) {
      const vexPass = (G.rivalPassives && blk.isBot && blk.name === 'BARÃO VEX') ? 1 : 0;
      const bCoin = (G.mode === 'bluff' ? 1 : 0) + vexPass;
      if (bCoin > 0) {
        blk.coins += bCoin;
        emit(G, { type: 'sfx', name: 'coins', count: bCoin });
        emit(G, { type: 'coins', fromId: 'treasury', toId: blk.id, count: bCoin });
      }
    }
    if (blk && blk.isBot && G.rivalPassives && blk.name === 'CONDE SILAS') {
      blk.coins += 1;
      emit(G, { type: 'sfx', name: 'coins', count: 1 });
      emit(G, { type: 'coins', fromId: 'treasury', toId: blk.id, count: 1 });
      addLog(G, 'MÃO DE FERRO: CONDE SILAS ganhou +1 moeda pelo bloqueio!', 'block');
    }
    addLog(G, `Bloqueio de ${blk.name} (${ROLE_META[role].name}) aceito.`, 'block');
    enterBeat(G, 'BLOQUEIO MANTIDO', `${blk.name} barrou a ação com ${ROLE_META[role].name}.`, role);
  }
  return true;
}

export function declareBlock(G, bid, role) {
  if (G.phase !== 'BLOCK_WINDOW' || !eligBlk(G).some(p => p.id === bid)) return false;
  if (!actMeta(G, G.pendingAction.type).blockBy.includes(role)) return false;
  const blk = byId(G, bid);
  clearStatuses(G);
  blk.status = 'block';
  G.phase = 'BLOCK_CHALLENGE';
  G.pendingBlock = { blockerId: bid, claimedRole: role };
  G.passedIds = [];
  G.phaseStartedAt = Date.now();
  recordClaim(G, bid, role);
  emit(G, { type: 'sfx', name: 'block' });
  if (role === 'contessa') emit(G, { type: 'sfx', name: 'roleCast', role: 'contessa' });
  emit(G, { type: 'shake', big: false });
  addLog(G, `${blk.name} bloqueou com ${ROLE_META[role].name}.`, 'block');
  emit(G, { type: 'banner', title: 'BLOQUEADO', sub: `${blk.name} declara ${ROLE_META[role].name}`, tone: role === 'contessa' ? 'gold' : 'blue' });
  return true;
}

export function declareChallenge(G, cid) {
  if (!['ACTION_CHALLENGE', 'BLOCK_CHALLENGE'].includes(G.phase)) return false;
  if (!eligChal(G).some(p => p.id === cid)) return false;
  const isBlk = G.phase === 'BLOCK_CHALLENGE';
  const aid = isBlk ? G.pendingBlock.blockerId : G.pendingAction.actorId;
  const role = isBlk ? G.pendingBlock.claimedRole : G.pendingAction.claimedRole;
  const chal = byId(G, cid), acc = byId(G, aid), rn = ROLE_META[role].name;
  chal.status = 'chal';
  G.phaseStartedAt = Date.now();

  emit(G, { type: 'sfx', name: 'challenge' });
  emit(G, { type: 'shake', big: true });

  if (hasRole(acc, role)) {
    const idx = acc.cards.findIndex(c => !c.revealed && c.role === role), rev = acc.cards[idx];
    G.deck = shuffle([...G.deck, { ...rev, revealed: false }]);
    acc.cards[idx] = G.deck.pop();
    removeClaim(G, aid, role);
    clearSpy(G, aid, rev.id);
    const afterLoss = isBlk ? 'NEXT_TURN' : (actMeta(G, G.pendingAction.type).blockBy.length ? 'TO_BLOCK_WINDOW' : 'EXECUTE_ACTION');
    G.phase = 'REVEAL_SHOWDOWN';
    G.showdown = { role, wasTruth: true, challengerId: cid, accusedId: aid, loserId: cid, afterLoss, summary: `${acc.name} realmente tinha ${rn}. ${chal.name} perde 1 influência.` };
    emit(G, { type: 'sfx', name: 'truth' });
    emit(G, { type: 'burst', color: '#38a86b', count: 32 });
    addLog(G, `${chal.name} duvidou de ${acc.name} — era verdade (${rn}).`);
    emit(G, { type: 'banner', title: 'ERA VERDADE', sub: `${acc.name} provou ${rn}`, tone: 'green' });
  } else {
    if (!isBlk && G.pendingAction.type === 'assassinate') acc.coins += assCost(G);
    removeClaim(G, aid, role);
    if (acc.isBot) { G.mem.botBluff[aid] = null; botReact(G, acc, 'gotCaught'); }
    else {
      G.players.filter(p => p.isBot && isAlive(p)).forEach(b => {
        G.mem.botSus[b.id] = Math.min(4, (G.mem.botSus[b.id] || 0) + (b.arch === 'skeptic' ? 2 : 1));
      });
      if (chal.isBot) botReact(G, chal, 'caught');
    }
    let bTxt = '';
    if (chal.isBot && G.rivalPassives && chal.name === 'DONA NIRA') {
      chal.coins += 1;
      emit(G, { type: 'sfx', name: 'coins', count: 1 });
      emit(G, { type: 'coins', fromId: 'treasury', toId: chal.id, count: 1 });
      bTxt += ' (+1 moeda Olho Clínico).';
      addLog(G, 'OLHO CLÍNICO: DONA NIRA ganhou +1 moeda pelo DUVIDO!', 'win');
    }
    if (G.joker && G.joker.id === 'bounty') {
      chal.coins += 2;
      emit(G, { type: 'sfx', name: 'coins', count: 2 });
      emit(G, { type: 'coins', fromId: 'treasury', toId: chal.id, count: 2 });
      bTxt += ' (+2 moedas do Curinga).';
    }
    if (G.mode === 'bluff') {
      chal.coins += 2;
      emit(G, { type: 'sfx', name: 'coins', count: 2 });
      emit(G, { type: 'coins', fromId: 'treasury', toId: chal.id, count: 2 });
      bTxt += ' (+2 moedas Corte Cega).';
    }
    const afterLoss = isBlk ? 'EXECUTE_ACTION' : 'NEXT_TURN';
    G.phase = 'REVEAL_SHOWDOWN';
    G.showdown = {
      role, wasTruth: false, challengerId: cid, accusedId: aid, loserId: aid, afterLoss,
      summary: (isBlk ? `Blefe no bloqueio: ${acc.name} não tinha ${rn}.` : `Blefe pego! ${acc.name} não tinha ${rn}.`) + bTxt,
    };
    emit(G, { type: 'sfx', name: 'bluff' });
    emit(G, { type: 'burst', color: '#fe5f55', count: 36 });
    addLog(G, `${chal.name} pegou o blefe de ${acc.name} (${rn})!`, 'win');
    emit(G, { type: 'banner', title: 'BLEFE PEGO!', sub: `${acc.name} não tinha ${rn}`, tone: 'red' });
  }
  return true;
}

export function continueSD(G) {
  if (G.phase !== 'REVEAL_SHOWDOWN' || !G.showdown) return false;
  const { loserId, afterLoss, summary } = G.showdown;
  G.showdown = null;
  enterLoss(G, loserId, summary, afterLoss);
  return true;
}

export function resolveExchange(G, actorId, keepIds) {
  if (G.phase !== 'AMBASSADOR_EXCHANGE' || !G.exchange || G.exchange.playerId !== actorId) return false;
  const { playerId, drawn, keepCount } = G.exchange;
  if (!Array.isArray(keepIds) || keepIds.length !== keepCount) return false;
  const p = byId(G, playerId), dead = p.cards.filter(c => c.revealed), pool = [...aliveCards(p), ...drawn];
  const uniq = new Set(keepIds);
  if (uniq.size !== keepCount) return false;
  const kept = [], ret = [];
  for (const c of pool) (uniq.has(c.id) ? kept : ret).push({ ...c, revealed: false });
  if (kept.length !== keepCount) return false;
  p.cards = [...kept, ...dead];
  G.deck = shuffle([...G.deck, ...ret]);
  G.exchange = null;
  G.mem.claimed[playerId] = [];
  G.mem.botBluff[playerId] = null;
  clearSpy(G, playerId);
  emit(G, { type: 'sfx', name: 'flip' });
  const exRole = G.useInquisitor ? 'inquisitor' : 'ambassador';
  addLog(G, `${p.name} trocou cartas no baralho.`);
  enterBeat(G, 'MÃO RENOVADA', `${p.name} devolveu ${ret.length} ${ret.length === 1 ? 'carta' : 'cartas'} ao monte.`, exRole);
  return true;
}

// ============================================================================
// SMART BOT AI (FOR HYBRID HUMAN + BOT ONLINE TABLES)
// ============================================================================
function botWeights(G, bot) {
  const base = WEIGHTS[bot.arch || 'cold'] || WEIGHTS.cold;
  const d = BOT_DIFFS[G.botDiff || 'court'] || BOT_DIFFS.court;
  return {
    bluff: Math.min(0.75, base.bluff * d.bluff),
    blkBluff: Math.min(0.65, base.blkBluff * d.bluff),
    chal: Math.min(0.68, base.chal * d.chal),
    agg: Math.min(0.98, base.agg * d.agg),
    mem: Math.min(0.99, base.mem * d.mem),
  };
}
function knownCopies(G, bot, r) {
  return (revealedCounts(G)[r] || 0) + aliveCards(bot).filter(c => c.role === r).length;
}
function botGuess(G, bot, tgt) {
  const spy = G.mem.spiedBy[bot.id] && G.mem.spiedBy[bot.id][tgt.id];
  if (spy && tgt.cards.some(c => c.id === spy.cardId && !c.revealed)) return { r: spy.role, q: `Eu vi seu ${ROLE_META[spy.role].name}.` };
  const w = botWeights(G, bot), mc = G.copiesPerRole;
  const claims = (G.mem.claimed[tgt.id] || []).filter(r => knownCopies(G, bot, r) < mc);
  if (claims.length && Math.random() < w.mem) { const r = claims[claims.length - 1]; return { r, q: `Aposto em ${ROLE_META[r].name}.` }; }
  const pool = [];
  for (const r of activeRoles(G)) { const rem = Math.max(0, mc - knownCopies(G, bot, r)); for (let i = 0; i < rem; i++) pool.push(r); }
  const r = pool.length ? pick(pool) : pick(activeRoles(G));
  return { r, q: `Palpite: ${ROLE_META[r].name}.` };
}
function botTarget(G, bot, act) {
  const v = validTargets(G, bot.id, act), w = botWeights(G, bot);
  return v.map(p => ({
    p,
    s: p.coins * 2.2 + aliveCards(p).length * 4.2 + (act === 'steal' ? Math.min(2, p.coins) * 5 : 0)
      + (act === 'coup' && G.mem.spiedBy[bot.id] && G.mem.spiedBy[bot.id][p.id] ? 14 : 0)
      + (act === 'coup' && (G.mem.claimed[p.id] || []).length ? 5 * w.mem : 0)
      + (p.coins >= coupCost(G, p) ? 6 : 0)
      + (!p.isBot ? (G.mem.botGrudge[bot.id] || 0) * 3.5 : 0)
      + Math.random() * (1 - w.agg) * 10,
  })).sort((a, b) => b.s - a.s)[0].p;
}

export function botAct(G, bot) {
  const w = botWeights(G, bot), cc = coupCost(G, bot), ac = assCost(G), mc = G.copiesPerRole;
  if (bot.coins >= mandatoryCoupAt(G)) {
    const t = botTarget(G, bot, 'coup'), g = botGuess(G, bot, t);
    return { type: 'coup', target: t.id, guess: G.guessingCoup ? g.r : null, q: G.guessingCoup ? g.q : 'Golpe de Estado.' };
  }
  if (bot.coins >= cc) {
    const t = botTarget(G, bot, 'coup');
    const sure = Boolean(G.mem.spiedBy[bot.id] && G.mem.spiedBy[bot.id][t.id]);
    const read = (G.mem.claimed[t.id] || []).length > 0;
    if (Math.random() < (!G.guessingCoup ? 0.85 : sure ? 0.96 : read ? 0.8 : 0.48)) {
      const g = botGuess(G, bot, t);
      return { type: 'coup', target: t.id, guess: G.guessingCoup ? g.r : null, q: G.guessingCoup ? g.q : 'Golpe de Estado.' };
    }
  }
  if (hasRole(bot, 'assassin') && bot.coins >= ac && Math.random() < 0.72) return { type: 'assassinate', target: botTarget(G, bot, 'assassinate').id, q: 'Alvo marcado.' };
  if (G.useInquisitor && hasRole(bot, 'inquisitor')) {
    if (Math.random() < 0.50) return { type: 'investigate', target: botTarget(G, bot, 'investigate').id, q: 'Mostre o que esconde.' };
    if (G.deck.length && Math.random() < 0.28) return { type: 'exchange', q: 'Trocando 1 carta.' };
  }
  if (hasRole(bot, 'duke') && Math.random() < 0.75) return { type: 'tax', q: 'Imposto da corte.' };
  const st = validTargets(G, bot.id, 'steal').filter(p => p.coins > 0);
  if (hasRole(bot, 'captain') && st.length && Math.random() < 0.65) return { type: 'steal', target: botTarget(G, bot, 'steal').id, q: 'Suas moedas.' };
  if (!G.useInquisitor && hasRole(bot, 'ambassador') && G.deck.length && Math.random() < 0.34) return { type: 'exchange', q: 'Consultando o monte.' };

  if (Math.random() < w.bluff) {
    const opts = [];
    if (knownCopies(G, bot, 'duke') < mc) opts.push('tax');
    if (bot.coins >= ac && knownCopies(G, bot, 'assassin') < mc) opts.push('assassinate');
    if (st.length && knownCopies(G, bot, 'captain') < mc) opts.push('steal');
    if (G.useInquisitor && knownCopies(G, bot, 'inquisitor') < mc) { opts.push('investigate'); if (G.deck.length) opts.push('exchange'); }
    if (!G.useInquisitor && G.deck.length && knownCopies(G, bot, 'ambassador') < mc) opts.push('exchange');
    if (opts.length) {
      const t = (Math.random() < 0.45 && opts.includes('tax')) ? 'tax' : pick(opts);
      return { type: t, target: actMeta(G, t).target ? botTarget(G, bot, t).id : null, q: 'Aposta na mesa.' };
    }
  }
  return Math.random() < 0.55 ? { type: 'foreign_aid', q: 'Ajuda externa.' } : { type: 'income' };
}

export function botChal(G, bot, role, aid, isBlk) {
  const w = botWeights(G, bot), mc = G.copiesPerRole, known = knownCopies(G, bot, role), acc = byId(G, aid);
  if (known >= mc) return { c: true, q: `Impossível. Todas as ${mc} cópias já contadas.` };
  if (acc) {
    const cl = G.mem.claimed[aid] || [], al = aliveCards(acc).length;
    if (cl.length > al && Math.random() < w.mem) return { c: true, q: 'Contradição nas suas cartas. Duvido!' };
  }
  let p = w.chal + (known === mc - 1 ? (bot.arch === 'calculator' ? 0.48 : 0.28) : 0);
  if (acc && !acc.isBot) p += Math.max(0, (G.mem.botSus[bot.id] || 0)) * 0.065;
  if (!isBlk && G.pendingAction.type === 'assassinate' && G.pendingAction.targetId === bot.id && aliveCards(bot).length === 1 && !hasRole(bot, 'contessa')) p = Math.max(p, 0.56);
  if (aliveCards(bot).length === 1 && known < mc - 1 && bot.arch !== 'skeptic') p *= 0.5;
  if (isBlk && G.pendingAction.actorId === bot.id) p += 0.14;
  if (G.players.filter(isAlive).length >= 4 && known < mc - 1) p *= 0.62;
  const c = Math.random() < Math.max(0.05, Math.min(0.88, p));
  return { c, q: c ? pick(['DUVIDO. Prove.', 'Não acredito.', 'Mostre a carta.']) : null };
}

export function botBlk(G, bot) {
  const w = botWeights(G, bot), roles = actMeta(G, G.pendingAction.type).blockBy;
  const real = roles.find(r => hasRole(bot, r));
  if (real && Math.random() < (G.pendingAction.type === 'assassinate' ? 0.98 : G.pendingAction.type === 'steal' ? 0.9 : 0.72)) {
    return { b: true, r: real, q: real === 'contessa' ? 'Condessa barra o ataque.' : 'Bloqueado.' };
  }
  let bc = w.blkBluff;
  if (G.pendingAction.type === 'assassinate') bc = aliveCards(bot).length === 1 ? 0.68 : bc + 0.12;
  else if (G.pendingAction.type === 'foreign_aid') bc *= 0.58;
  const v = roles.filter(r => knownCopies(G, bot, r) < G.copiesPerRole);
  if (v.length && Math.random() < bc) return { b: true, r: pick(v), q: 'Bloqueado.' };
  return { b: false };
}

export function botPickLossCard(bot) {
  return [...aliveCards(bot)].sort((a, b) => ROLE_VAL[a.role] - ROLE_VAL[b.role])[0];
}

export function botPickExchangeKeep(G, bot) {
  const pool = [...aliveCards(bot), ...G.exchange.drawn].sort((x, y) => (ROLE_VAL[y.role] + Math.random() * 0.6) - (ROLE_VAL[x.role] + Math.random() * 0.6));
  const ch = [];
  for (const c of pool) if (ch.length < G.exchange.keepCount && !ch.some(k => k.role === c.role)) ch.push(c);
  for (const c of pool) if (ch.length < G.exchange.keepCount && !ch.some(k => k.id === c.id)) ch.push(c);
  return ch.map(c => c.id);
}

// ============================================================================
// ANTI-CHEAT PER-VIEWER SERIALIZATION (NEVER LEAKS PRIVATE CARDS OR DECK!)
// ============================================================================
export function serializeFor(G, viewerId) {
  const isOver = G.phase === 'GAME_OVER';
  const mySpies = (G.mem.spiedBy && G.mem.spiedBy[viewerId]) || {};

  return {
    turn: G.turn,
    phase: G.phase,
    curIdx: G.curIdx,
    deckCount: G.deck.length,
    mode: G.mode,
    useInquisitor: G.useInquisitor,
    useJokers: G.useJokers,
    guessingCoup: G.guessingCoup,
    botDiff: G.botDiff,
    rivalPassives: G.rivalPassives,
    copiesPerRole: G.copiesPerRole,
    activeRoles: activeRoles(G),
    joker: G.joker,
    jokerLeft: G.jokerLeft,
    duel: G.duel,
    winnerId: G.winnerId,
    phaseStartedAt: G.phaseStartedAt,
    pendingAction: G.pendingAction,
    pendingBlock: G.pendingBlock,
    passedIds: G.passedIds,
    showdown: G.showdown,
    coupShowdown: G.coupShowdown,
    beat: G.beat,
    loss: G.loss,
    // Anti-cheat: only the exchanging player sees the drawn cards!
    exchange: G.exchange ? (
      G.exchange.playerId === viewerId
        ? G.exchange
        : { playerId: G.exchange.playerId, keepCount: G.exchange.keepCount, drawnCount: G.exchange.drawn.length, role: G.exchange.role }
    ) : null,
    // Anti-cheat: only the spying Inquisitor sees the target card!
    spyState: G.spyState ? (
      G.spyState.actorId === viewerId
        ? G.spyState
        : { actorId: G.spyState.actorId, targetId: G.spyState.targetId }
    ) : null,
    spied: mySpies,
    claimed: G.mem.claimed,
    logs: G.logs.slice(0, 35),
    players: G.players.map(p => ({
      id: p.id,
      name: p.name,
      isBot: p.isBot,
      avatar: p.avatar,
      title: p.title,
      arch: p.arch,
      coins: p.coins,
      speech: p.speech,
      status: p.status,
      connected: p.connected,
      cards: p.cards.map(c => ({
        id: c.id,
        revealed: c.revealed,
        role: (p.id === viewerId || c.revealed || isOver) ? c.role : null,
      })),
    })),
  };
}
