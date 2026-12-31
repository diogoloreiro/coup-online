import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { WebSocketServer } from 'ws';
import {
  createMatch, serializeFor, drainEvents, byId, isAlive,
  declareAction, declareChallenge, declareBlock, passWindow,
  resolveLoss, resolveExchange, resolveSpy, continueCoup, continueSD, advanceTurn,
  eligChal, eligBlk, botAct, botChal, botBlk, botPickLossCard, botPickExchangeKeep,
  setSpeech, BOT_PRESETS, GAME_MODES, BOT_DIFFS,
} from './engine.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.resolve(__dirname, '../public');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css':  'text/css; charset=utf-8',
  '.js':   'application/javascript; charset=utf-8',
  '.mjs':  'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg':  'image/svg+xml',
  '.png':  'image/png',
  '.webp': 'image/webp',
};

const CODE_ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const AVATAR_NAMES = new Set(BOT_PRESETS.map(b => b.avatar));
const TAUNT_MAP = {
  calm: 'Confia, tenho a carta.',
  bait: 'Paga pra ver!',
  warn: 'Cheiro de blefe...',
  rich: 'Olha a conta desse aí!',
  gg:   'Boa jogada!',
};

function genCode(rooms) {
  for (let tries = 0; tries < 50; tries++) {
    let c = '';
    const bytes = crypto.randomBytes(4);
    for (let i = 0; i < 4; i++) c += CODE_ALPHA[bytes[i] % CODE_ALPHA.length];
    if (!rooms.has(c)) return c;
  }
  return crypto.randomBytes(3).toString('hex').toUpperCase();
}

function sanitizeName(raw, fallback = 'JOGADOR') {
  const s = String(raw || '').replace(/[^\p{L}\p{N} _.-]/gu, '').trim().slice(0, 16);
  return (s || fallback).toUpperCase();
}

function sanitizeTitle(raw) {
  return String(raw || '').replace(/[^\p{L}\p{N} .-]/gu, '').trim().slice(0, 24).toUpperCase();
}

function sendJSON(ws, obj) {
  if (ws && ws.readyState === 1) {
    try { ws.send(JSON.stringify(obj)); } catch {}
  }
}

export function createServerApp({ port = Number(process.env.PORT) || 3000 } = {}) {
  const rooms = new Map();
  const startedAt = Date.now();

  function clearRoomTimers(room) {
    if (room.botTimer) { clearTimeout(room.botTimer); room.botTimer = null; }
    if (room.phaseTimer) { clearTimeout(room.phaseTimer); room.phaseTimer = null; }
    room.deadlineAt = null;
  }

  function roomSnapshotFor(room, viewerId, events = []) {
    const G = room.game;
    const membersView = room.members.map(m => ({
      id: m.id,
      name: m.name,
      avatar: m.avatar,
      title: m.title,
      connected: m.connected,
      isHost: m.id === room.hostID,
      spectator: Boolean(m.spectator),
      wins: room.scores[m.name] || 0,
    }));

    const deadlineInMs = room.deadlineAt ? Math.max(0, room.deadlineAt - Date.now()) : null;
    return {
      type: 'state',
      room: {
        code: room.code,
        status: room.status,
        hostId: room.hostID,
        config: room.config,
        members: membersView,
        scores: room.scores,
        deadlineAt: room.deadlineAt || null,
        deadlineInMs,
        deadlineTotalMs: room.deadlineTotalMs || null,
      },
      youId: viewerId,
      game: G ? serializeFor(G, viewerId) : null,
      events,
    };
  }

  function broadcast(room, { reschedule = true } = {}) {
    room.lastActive = Date.now();
    const G = room.game;
    // Record session win once when entering GAME_OVER
    if (G && G.phase === 'GAME_OVER' && !room.scoredMatch && G.winnerId) {
      room.scoredMatch = true;
      const w = byId(G, G.winnerId);
      if (w) room.scores[w.name] = (room.scores[w.name] || 0) + 1;
    }
    if (reschedule) scheduleRoom(room);
    const events = G ? drainEvents(G) : [];
    for (const m of room.members) {
      if (m.connected && m.ws) {
        sendJSON(m.ws, roomSnapshotFor(room, m.id, events));
      }
    }
  }

  function setDeadline(room, ms) {
    room.deadlineTotalMs = ms;
    room.deadlineAt = Date.now() + ms;
  }

  function scheduleRoom(room) {
    clearRoomTimers(room);
    room.deadlineTotalMs = null;
    const G = room.game;
    if (room.status !== 'playing' || !G || G.phase === 'GAME_OVER') return;

    const timerMs = (room.config.timerSec || 0) * 1000;

    // Auto-advance beats & showdowns
    if (G.phase === 'ACTION_BEAT') {
      room.phaseTimer = setTimeout(() => {
        if (!room.game || room.game.phase !== 'ACTION_BEAT') return;
        room.game.beat = null;
        advanceTurn(room.game);
        broadcast(room);
      }, 2100);
      return;
    }
    if (G.phase === 'COUP_SHOWDOWN' || G.phase === 'REVEAL_SHOWDOWN') {
      room.phaseTimer = setTimeout(() => {
        if (!room.game) return;
        if (room.game.phase === 'COUP_SHOWDOWN') continueCoup(room.game);
        else if (room.game.phase === 'REVEAL_SHOWDOWN') continueSD(room.game);
        broadcast(room);
      }, 3300);
      return;
    }

    // Active turn in ACTION_SELECT
    if (G.phase === 'ACTION_SELECT') {
      const act = G.players[G.curIdx];
      if (!act) return;
      if (act.isBot) {
        room.botTimer = setTimeout(() => {
          if (!room.game || room.game.phase !== 'ACTION_SELECT') return;
          const d = botAct(room.game, act);
          if (d.q) setSpeech(room.game, act.id, d.q);
          declareAction(room.game, act.id, d.type, d.target || null, d.guess || null);
          broadcast(room);
        }, 1150);
      } else if (!act.connected) {
        // Offline human: short 4s grace for fast F5 reconnect, then auto-act so table never freezes!
        const graceMs = 4000;
        setDeadline(room, graceMs);
        room.phaseTimer = setTimeout(() => {
          if (!room.game || room.game.phase !== 'ACTION_SELECT') return;
          const cur = room.game.players[room.game.curIdx];
          if (!cur || cur.id !== act.id || cur.connected) return;
          const foes = room.game.players.filter(p => p.id !== cur.id && isAlive(p));
          if (cur.coins >= (room.game.mode === 'blitz' ? 8 : 10) && foes.length) {
            declareAction(room.game, cur.id, 'coup', foes[0].id, room.game.guessingCoup ? room.game.activeRoles?.[0] || 'duke' : null);
          } else {
            declareAction(room.game, cur.id, 'income');
          }
          broadcast(room);
        }, graceMs);
      } else if (timerMs > 0) {
        // Turn timer for connected human (auto-acts with Income or mandatory Coup if AFK)
        const turnMs = Math.max(20000, timerMs + 10000);
        setDeadline(room, turnMs);
        room.phaseTimer = setTimeout(() => {
          if (!room.game || room.game.phase !== 'ACTION_SELECT') return;
          const cur = room.game.players[room.game.curIdx];
          if (!cur || cur.id !== act.id) return;
          const foes = room.game.players.filter(p => p.id !== cur.id && isAlive(p));
          if (cur.coins >= (room.game.mode === 'blitz' ? 8 : 10) && foes.length) {
            declareAction(room.game, cur.id, 'coup', foes[0].id, room.game.guessingCoup ? room.game.activeRoles?.[0] || 'duke' : null);
          } else {
            declareAction(room.game, cur.id, 'income');
          }
          broadcast(room);
        }, turnMs);
      }
      return;
    }

    // Challenge & Block windows (Humans react first; bots react after humans pass, or reaction timer auto-passes AFK humans)
    if (G.phase === 'ACTION_CHALLENGE' || G.phase === 'BLOCK_CHALLENGE') {
      const elig = eligChal(G);
      const humansWaiting = elig.filter(p => !p.isBot && p.connected);
      const botsWaiting = elig.filter(p => p.isBot);
      const offlineHumans = elig.filter(p => !p.isBot && !p.connected);

      if (offlineHumans.length) {
        // Auto-pass disconnected humans quickly so table never freezes!
        room.botTimer = setTimeout(() => {
          if (!room.game) return;
          for (const p of offlineHumans) passWindow(room.game, p.id);
          broadcast(room);
        }, 400);
        return;
      }

      if (humansWaiting.length === 0 && botsWaiting.length > 0) {
        const b = botsWaiting[0];
        room.botTimer = setTimeout(() => {
          if (!room.game || !['ACTION_CHALLENGE', 'BLOCK_CHALLENGE'].includes(room.game.phase)) return;
          const isBlk = room.game.phase === 'BLOCK_CHALLENGE';
          const role = isBlk ? room.game.pendingBlock.claimedRole : room.game.pendingAction.claimedRole;
          const aid = isBlk ? room.game.pendingBlock.blockerId : room.game.pendingAction.actorId;
          const d = botChal(room.game, b, role, aid, isBlk);
          if (d.c) { if (d.q) setSpeech(room.game, b.id, d.q); declareChallenge(room.game, b.id); }
          else passWindow(room.game, b.id);
          broadcast(room);
        }, 850);
      } else if (humansWaiting.length > 0 && timerMs > 0) {
        setDeadline(room, timerMs);
        room.phaseTimer = setTimeout(() => {
          if (!room.game || !['ACTION_CHALLENGE', 'BLOCK_CHALLENGE'].includes(room.game.phase)) return;
          for (const p of eligChal(room.game).filter(x => !x.isBot)) passWindow(room.game, p.id);
          broadcast(room);
        }, timerMs);
      }
      return;
    }

    if (G.phase === 'BLOCK_WINDOW') {
      const elig = eligBlk(G);
      const humansWaiting = elig.filter(p => !p.isBot && p.connected);
      const botsWaiting = elig.filter(p => p.isBot);
      const offlineHumans = elig.filter(p => !p.isBot && !p.connected);

      if (offlineHumans.length) {
        room.botTimer = setTimeout(() => {
          if (!room.game) return;
          for (const p of offlineHumans) passWindow(room.game, p.id);
          broadcast(room);
        }, 400);
        return;
      }

      if (humansWaiting.length === 0 && botsWaiting.length > 0) {
        const b = botsWaiting[0];
        room.botTimer = setTimeout(() => {
          if (!room.game || room.game.phase !== 'BLOCK_WINDOW') return;
          const d = botBlk(room.game, b);
          if (d.b) { if (d.q) setSpeech(room.game, b.id, d.q); declareBlock(room.game, b.id, d.r); }
          else passWindow(room.game, b.id);
          broadcast(room);
        }, 850);
      } else if (humansWaiting.length > 0 && timerMs > 0) {
        setDeadline(room, timerMs);
        room.phaseTimer = setTimeout(() => {
          if (!room.game || room.game.phase !== 'BLOCK_WINDOW') return;
          for (const p of eligBlk(room.game).filter(x => !x.isBot)) passWindow(room.game, p.id);
          broadcast(room);
        }, timerMs);
      }
      return;
    }

    if (G.phase === 'LOSE_INFLUENCE' && G.loss) {
      const lp = byId(G, G.loss.playerId);
      if (!lp) return;
      if (lp.isBot || !lp.connected) {
        room.botTimer = setTimeout(() => {
          if (!room.game || room.game.phase !== 'LOSE_INFLUENCE') return;
          const c = botPickLossCard(lp);
          if (c) resolveLoss(room.game, lp.id, c.id);
          broadcast(room);
        }, lp.isBot ? 900 : 1800);
      } else if (timerMs > 0) {
        const waitMs = Math.max(20000, timerMs + 5000);
        setDeadline(room, waitMs);
        room.phaseTimer = setTimeout(() => {
          if (!room.game || room.game.phase !== 'LOSE_INFLUENCE' || !room.game.loss) return;
          const cur = byId(room.game, room.game.loss.playerId);
          const c = cur && botPickLossCard(cur);
          if (c) resolveLoss(room.game, cur.id, c.id);
          broadcast(room);
        }, waitMs);
      }
      return;
    }

    if (G.phase === 'AMBASSADOR_EXCHANGE' && G.exchange) {
      const ep = byId(G, G.exchange.playerId);
      if (!ep) return;
      if (ep.isBot || !ep.connected) {
        room.botTimer = setTimeout(() => {
          if (!room.game || room.game.phase !== 'AMBASSADOR_EXCHANGE') return;
          resolveExchange(room.game, ep.id, botPickExchangeKeep(room.game, ep));
          broadcast(room);
        }, ep.isBot ? 1000 : 1800);
      } else if (timerMs > 0) {
        const waitMs = Math.max(25000, timerMs + 10000);
        setDeadline(room, waitMs);
        room.phaseTimer = setTimeout(() => {
          if (!room.game || room.game.phase !== 'AMBASSADOR_EXCHANGE' || !room.game.exchange) return;
          const cur = byId(room.game, room.game.exchange.playerId);
          if (cur) resolveExchange(room.game, cur.id, botPickExchangeKeep(room.game, cur));
          broadcast(room);
        }, waitMs);
      }
      return;
    }

    if (G.phase === 'INQUISITOR_SPY' && G.spyState) {
      const sp = byId(G, G.spyState.actorId);
      if (!sp) return;
      if (sp.isBot || !sp.connected) {
        room.botTimer = setTimeout(() => {
          if (!room.game || room.game.phase !== 'INQUISITOR_SPY') return;
          resolveSpy(room.game, sp.id, false);
          broadcast(room);
        }, 1500);
      } else if (timerMs > 0) {
        const waitMs = Math.max(20000, timerMs + 5000);
        setDeadline(room, waitMs);
        room.phaseTimer = setTimeout(() => {
          if (!room.game || room.game.phase !== 'INQUISITOR_SPY' || !room.game.spyState) return;
          resolveSpy(room.game, room.game.spyState.actorId, false);
          broadcast(room);
        }, waitMs);
      }
    }
  }

  function ensureHost(room) {
    const cur = room.members.find(m => m.id === room.hostID && m.connected);
    if (cur) return;
    const next = room.members.find(m => m.connected);
    if (next) room.hostID = next.id;
  }

  // HTTP server (static files + /health)
  const server = http.createServer((req, res) => {
    const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    if (url.pathname === '/health') {
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ ok: true, rooms: rooms.size, uptimeSec: Math.floor((Date.now() - startedAt) / 1000) }));
      return;
    }
    let rel = url.pathname === '/' ? '/index.html' : url.pathname;
    rel = path.normalize(rel).replace(/^(\.\.[/\\])+/, '');
    const full = path.join(PUBLIC_DIR, rel);
    if (!full.startsWith(PUBLIC_DIR) || !fs.existsSync(full) || fs.statSync(full).isDirectory()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }
    const ext = path.extname(full);
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Cache-Control': ext === '.html' || ext === '.js' ? 'no-cache' : 'public, max-age=3600',
    });
    fs.createReadStream(full).pipe(res);
  });

  // WebSocket Server
  const wss = new WebSocketServer({ server, path: '/ws', maxPayload: 16 * 1024 });

  wss.on('connection', (ws) => {
    ws.isAlive = true;
    ws.on('pong', () => { ws.isAlive = true; });

    let boundRoom = null;
    let boundMember = null;

    ws.on('message', (raw) => {
      ws.isAlive = true;
      let msg;
      try { msg = JSON.parse(String(raw)); } catch { sendJSON(ws, { type: 'error', msg: 'Mensagem inválida.' }); return; }
      if (!msg || typeof msg.type !== 'string') return;

      if (msg.type === 'ping') {
        sendJSON(ws, { type: 'pong', ts: Date.now() });
        return;
      }

      // 1. CREATE ROOM
      if (msg.type === 'create_room') {
        const code = genCode(rooms);
        const memberId = 'p-' + crypto.randomBytes(4).toString('hex');
        const token = crypto.randomBytes(16).toString('hex');
        const name = sanitizeName(msg.name, 'ANFITRIÃO');
        const avatar = AVATAR_NAMES.has(msg.avatar) ? msg.avatar : 'BARÃO VEX';
        const title = sanitizeTitle(msg.title);

        const member = { id: memberId, token, name, avatar, title, connected: true, ws, spectator: false };
        const room = {
          code,
          status: 'lobby',
          hostID: memberId,
          members: [member],
          scores: { [name]: 0 },
          config: { mode: 'classic', useInquisitor: true, useJokers: true, guessingCoup: true, botCount: 1, botDiff: 'court', timerSec: 20 },
          game: null,
          scoredMatch: false,
          botTimer: null,
          phaseTimer: null,
          deadlineAt: null,
          deadlineTotalMs: null,
          lastActive: Date.now(),
        };
        rooms.set(code, room);
        boundRoom = room; boundMember = member;
        sendJSON(ws, { type: 'joined', code, youId: memberId, token });
        broadcast(room);
        return;
      }

      // 2. JOIN / RECONNECT ROOM
      if (msg.type === 'join_room') {
        const code = String(msg.code || '').trim().toUpperCase();
        const room = rooms.get(code);
        if (!room) { sendJSON(ws, { type: 'error', msg: `Sala "${code}" não encontrada.` }); return; }

        // Check reconnect token first!
        if (msg.token) {
          const prev = room.members.find(m => m.token === msg.token);
          if (prev) {
            const wasConnected = prev.connected;
            if (prev.ws && prev.ws !== ws) { try { prev.ws.close(4001, 'Reconectado em outra aba'); } catch {} }
            prev.ws = ws;
            prev.connected = true;
            if (room.game) {
              const gp = byId(room.game, prev.id);
              if (gp) gp.connected = true;
            }
            boundRoom = room; boundMember = prev;
            sendJSON(ws, { type: 'joined', code, youId: prev.id, token: prev.token, reconnected: true });
            broadcast(room, { reschedule: !wasConnected });
            return;
          }
        }

        if (room.members.length >= 10) { sendJSON(ws, { type: 'error', msg: 'Sala lotada (máximo 10 jogadores).' }); return; }
        let name = sanitizeName(msg.name, `CONVIDADO ${room.members.length + 1}`);
        if (room.members.some(m => m.name === name)) name = `${name.slice(0, 12)} #${room.members.length + 1}`;
        const avatar = AVATAR_NAMES.has(msg.avatar) ? msg.avatar : BOT_PRESETS[room.members.length % BOT_PRESETS.length].avatar;
        const title = sanitizeTitle(msg.title);
        const memberId = 'p-' + crypto.randomBytes(4).toString('hex');
        const token = crypto.randomBytes(16).toString('hex');
        const member = { id: memberId, token, name, avatar, title, connected: true, ws, spectator: room.status === 'playing' };
        room.members.push(member);
        if (!(name in room.scores)) room.scores[name] = 0;

        // Clamp botCount if human joins
        const maxBots = Math.max(0, Math.min(5, 10 - room.members.length));
        if (room.config.botCount > maxBots) room.config.botCount = maxBots;

        boundRoom = room; boundMember = member;
        sendJSON(ws, { type: 'joined', code, youId: memberId, token });
        broadcast(room, { reschedule: room.status !== 'playing' });
        return;
      }

      if (!boundRoom || !boundMember) { sendJSON(ws, { type: 'error', msg: 'Entre em uma sala primeiro.' }); return; }
      const room = boundRoom, me = boundMember;

      // 3. LOBBY & ROOM MANAGEMENT
      if (msg.type === 'update_profile') {
        if (room.status === 'lobby') {
          if (msg.avatar && AVATAR_NAMES.has(msg.avatar)) me.avatar = msg.avatar;
          if (typeof msg.title === 'string') me.title = sanitizeTitle(msg.title);
          broadcast(room, { reschedule: false });
        }
        return;
      }

      if (msg.type === 'update_config') {
        if (me.id !== room.hostID || room.status !== 'lobby') return;
        const c = room.config;
        if (msg.mode && GAME_MODES[msg.mode]) c.mode = msg.mode;
        if (typeof msg.useInquisitor === 'boolean') c.useInquisitor = msg.useInquisitor;
        if (typeof msg.useJokers === 'boolean') c.useJokers = msg.useJokers;
        if (typeof msg.guessingCoup === 'boolean') c.guessingCoup = msg.guessingCoup;
        if (msg.botDiff && BOT_DIFFS[msg.botDiff]) c.botDiff = msg.botDiff;
        if (typeof msg.timerSec === 'number' && [0, 15, 20, 25].includes(msg.timerSec)) c.timerSec = msg.timerSec;
        if (typeof msg.botCount === 'number') {
          const maxB = Math.max(0, Math.min(5, 10 - room.members.length));
          c.botCount = Math.max(0, Math.min(maxB, Math.floor(msg.botCount)));
        }
        broadcast(room, { reschedule: false });
        return;
      }

      if (msg.type === 'start_match' || msg.type === 'rematch') {
        if (me.id !== room.hostID) { sendJSON(ws, { type: 'error', msg: 'Apenas o anfitrião pode iniciar.' }); return; }
        const activeHumans = room.members.filter(m => m.connected);
        const total = activeHumans.length + room.config.botCount;
        if (total < 2) { sendJSON(ws, { type: 'error', msg: 'Adicione pelo menos 1 amigo ou 1 bot para começar!' }); return; }
        clearRoomTimers(room);
        room.members.forEach(m => { m.spectator = !m.connected; });
        room.game = createMatch(activeHumans, room.config);
        room.status = 'playing';
        room.scoredMatch = false;
        broadcast(room);
        return;
      }

      if (msg.type === 'back_to_lobby') {
        if (me.id !== room.hostID) return;
        clearRoomTimers(room);
        room.status = 'lobby';
        room.game = null;
        room.scoredMatch = false;
        room.members.forEach(m => { m.spectator = false; });
        broadcast(room);
        return;
      }

      if (msg.type === 'leave_room') {
        cleanupMember(room, me, true);
        boundRoom = null; boundMember = null;
        sendJSON(ws, { type: 'left' });
        return;
      }

      // 4. IN-GAME ACTIONS (AUTHORITATIVE)
      const G = room.game;
      if (!G || room.status !== 'playing') return;

      if (msg.type === 'taunt') {
        const txt = TAUNT_MAP[msg.kind];
        if (txt) { setSpeech(G, me.id, txt); broadcast(room, { reschedule: false }); }
        return;
      }

      let changed = false;
      if (msg.type === 'act') changed = declareAction(G, me.id, msg.actionType, msg.targetId || null, msg.guessedRole || null);
      else if (msg.type === 'challenge') changed = declareChallenge(G, me.id);
      else if (msg.type === 'block') changed = declareBlock(G, me.id, msg.role);
      else if (msg.type === 'pass') changed = passWindow(G, me.id);
      else if (msg.type === 'lose_card') changed = resolveLoss(G, me.id, msg.cardId);
      else if (msg.type === 'exchange_keep') changed = resolveExchange(G, me.id, msg.keepIds);
      else if (msg.type === 'spy_decide') changed = resolveSpy(G, me.id, Boolean(msg.forceSwap));
      else if (msg.type === 'continue') {
        if (G.phase === 'ACTION_BEAT') { G.beat = null; advanceTurn(G); changed = true; }
        else if (G.phase === 'COUP_SHOWDOWN') changed = continueCoup(G);
        else if (G.phase === 'REVEAL_SHOWDOWN') changed = continueSD(G);
      }
      if (changed) broadcast(room);
    });

    ws.on('close', () => {
      if (boundRoom && boundMember && boundMember.ws === ws) {
        cleanupMember(boundRoom, boundMember, false);
      }
    });
  });

  function cleanupMember(room, member, permanent) {
    member.connected = false;
    member.ws = null;
    if (room.game) {
      const gp = byId(room.game, member.id);
      if (gp) gp.connected = false;
    }
    if (permanent && room.status === 'lobby') {
      room.members = room.members.filter(m => m.id !== member.id);
    }
    ensureHost(room);
    if (room.members.every(m => !m.connected) && room.status === 'lobby' && permanent) {
      clearRoomTimers(room);
      rooms.delete(room.code);
      return;
    }
    broadcast(room);
  }

  // Heartbeat & Idle Room Garbage Collection (12s detects silent 4G/proxy drops quickly)
  const hbInterval = setInterval(() => {
    for (const ws of wss.clients) {
      if (!ws.isAlive) { ws.terminate(); continue; }
      ws.isAlive = false;
      try { ws.ping(); } catch {}
    }
    const now = Date.now();
    for (const [code, room] of rooms) {
      const anyConn = room.members.some(m => m.connected);
      if (!anyConn && now - room.lastActive > 20 * 60 * 1000) {
        clearRoomTimers(room);
        rooms.delete(code);
      }
    }
  }, 12000);
  hbInterval.unref();

  return {
    server, wss, rooms,
    listen: (p = port) => new Promise(resolve => server.listen(p, '0.0.0.0', () => resolve(server.address()))),
    close: () => new Promise(resolve => {
      clearInterval(hbInterval);
      for (const room of rooms.values()) clearRoomTimers(room);
      for (const ws of wss.clients) try { ws.terminate(); } catch {}
      wss.close(() => server.close(() => resolve()));
    }),
  };
}

// Start directly when executed as main entry
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT) || 3000;
  const app = createServerApp({ port });
  app.listen(port).then((addr) => {
    console.log(`[COUP ONLINE] Servidor rodando em http://0.0.0.0:${addr.port} (/health, /ws)`);
  });
}
