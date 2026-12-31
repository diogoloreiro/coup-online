import assert from 'node:assert/strict';
import WebSocket from 'ws';
import { createServerApp } from '../server/index.mjs';

function connectClient(port) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(`ws://127.0.0.1:${port}/ws`);
    const inbox = [];
    const waiters = [];
    ws.on('message', (raw) => {
      const msg = JSON.parse(String(raw));
      inbox.push(msg);
      for (let i = waiters.length - 1; i >= 0; i--) {
        if (waiters[i].pred(msg)) {
          const w = waiters.splice(i, 1)[0];
          clearTimeout(w.t);
          w.res(msg);
        }
      }
    });
    const client = {
      ws,
      lastState: null,
      send: (obj) => ws.send(JSON.stringify(obj)),
      clearInbox: () => { inbox.length = 0; },
      waitFor: (pred, ms = 4000) => new Promise((res, rej) => {
        const hit = inbox.find(pred);
        if (hit) { inbox.splice(inbox.indexOf(hit), 1); return res(hit); }
        const t = setTimeout(() => rej(new Error('Timeout waiting for WS message')), ms);
        waiters.push({ pred, res, t });
      }),
      close: () => new Promise(r => { if (ws.readyState >= 2) return r(); ws.once('close', r); ws.close(); }),
    };
    ws.on('message', (raw) => {
      const m = JSON.parse(String(raw));
      if (m.type === 'state') client.lastState = m;
    });
    ws.once('open', () => resolve(client));
    ws.once('error', reject);
  });
}

async function run() {
  const app = createServerApp({ port: 0 });
  const addr = await app.listen(0);
  const port = addr.port;
  console.log(`[TEST] Server listening on port ${port}`);

  try {
    // 1. Health check
    const hRes = await fetch(`http://127.0.0.1:${port}/health`);
    assert.equal(hRes.status, 200);
    const hJson = await hRes.json();
    assert.equal(hJson.ok, true);
    console.log('[PASS] GET /health returns 200 ok');

    // 2. Create room + Join + Hybrid 2 Humans + 1 Bot + Anti-Cheat verification
    const cA = await connectClient(port);
    const cB = await connectClient(port);

    cA.send({ type: 'create_room', name: 'DIOGO', avatar: 'CORVO' });
    const jA = await cA.waitFor(m => m.type === 'joined');
    assert.equal(jA.code.length, 4);

    cB.send({ type: 'join_room', code: jA.code, name: 'JOAO', avatar: 'BARÃO VEX' });
    const jB = await cB.waitFor(m => m.type === 'joined');
    assert.equal(jB.code, jA.code);

    cA.send({ type: 'update_config', botCount: 1, useInquisitor: true, timerSec: 0, mode: 'classic' });
    await cB.waitFor(m => m.type === 'state' && m.room.config.botCount === 1);

    cA.send({ type: 'start_match' });
    const stA = await cA.waitFor(m => m.type === 'state' && m.room.status === 'playing' && m.game);
    const stB = await cB.waitFor(m => m.type === 'state' && m.room.status === 'playing' && m.game);

    assert.equal(stA.game.players.length, 3, '2 humans + 1 bot = 3 players');
    assert.equal(stA.game.copiesPerRole, 3, '3 players => 3 copies/role');
    assert.equal(stA.game.deckCount, 9, '15 - 6 dealt = 9 in deck');
    assert.equal('deck' in stA.game, false, 'ANTI-CHEAT: deck array must NEVER be sent to client!');

    // Anti-Cheat: Client A sees ONLY A's roles; B and Bot roles MUST be null!
    for (const p of stA.game.players) {
      for (const c of p.cards) {
        if (p.id === jA.youId) assert(c.role !== null, 'Viewer A must see own cards');
        else assert.equal(c.role, null, `ANTI-CHEAT: Viewer A must NOT see ${p.name}'s private card!`);
      }
    }
    for (const p of stB.game.players) {
      for (const c of p.cards) {
        if (p.id === jB.youId) assert(c.role !== null, 'Viewer B must see own cards');
        else assert.equal(c.role, null, `ANTI-CHEAT: Viewer B must NOT see ${p.name}'s private card!`);
      }
    }
    console.log('[PASS] Hybrid 2-human + 1-bot match & Anti-Cheat PlayerView verified (0 card leaks)');

    // 3. Disconnect & Token Reconnect Mid-Match
    await cB.close();
    await cA.waitFor(m => m.type === 'state' && m.room.members.some(x => x.id === jB.youId && !x.connected));
    const cB2 = await connectClient(port);
    cB2.send({ type: 'join_room', code: jA.code, token: jB.token, name: 'JOAO' });
    const recB = await cB2.waitFor(m => m.type === 'joined');
    assert.equal(recB.reconnected, true, 'Must reconnect with token');
    assert.equal(recB.youId, jB.youId, 'Must keep exact seat ID');
    const stB2 = await cB2.waitFor(m => m.type === 'state' && m.room.status === 'playing');
    const meB2 = stB2.game.players.find(p => p.id === jB.youId);
    assert.equal(meB2.connected, true);
    assert.equal(meB2.cards.length, 2);
    console.log('[PASS] Mid-match disconnect & seamless token reconnect verified');

    // 4. Full 2-Human Blitz Match -> GAME_OVER -> Session Scoreboard -> 1-Click Rematch
    cA.send({ type: 'back_to_lobby' });
    await cB2.waitFor(m => m.type === 'state' && m.room.status === 'lobby');
    cA.send({ type: 'update_config', botCount: 0, mode: 'blitz', guessingCoup: false, timerSec: 0, useInquisitor: false });
    await cB2.waitFor(m => m.type === 'state' && m.room.config.botCount === 0 && m.room.config.mode === 'blitz');

    cA.clearInbox(); cB2.clearInbox();
    cA.send({ type: 'start_match' });
    let curA = await cA.waitFor(m => m.type === 'state' && m.room.status === 'playing' && m.game && m.game.mode === 'blitz');
    let curB = await cB2.waitFor(m => m.type === 'state' && m.room.status === 'playing' && m.game && m.game.mode === 'blitz');
    assert.equal(curA.game.copiesPerRole, 2, '2 players => 2 copies/role (10 cards)');
    assert.equal(curA.game.deckCount, 6, '10 - 4 dealt = 6 in deck');

    const mapClient = { [jA.youId]: cA, [jB.youId]: cB2 };
    let steps = 0;
    while (curA.game.phase !== 'GAME_OVER' && steps < 80) {
      steps++;
      const G = curA.game;
      if (G.phase === 'ACTION_SELECT') {
        const active = G.players[G.curIdx];
        const other = G.players.find(p => p.id !== active.id);
        const cl = mapClient[active.id];
        if (active.coins >= 5) cl.send({ type: 'act', actionType: 'coup', targetId: other.id });
        else if (steps % 2 === 0) cl.send({ type: 'act', actionType: 'tax' });
        else cl.send({ type: 'act', actionType: 'income' });
      } else if (G.phase === 'ACTION_CHALLENGE') {
        const other = G.players.find(p => p.id !== G.pendingAction.actorId);
        // Test challenge on first tax, pass otherwise
        if (steps === 2) mapClient[other.id].send({ type: 'challenge' });
        else mapClient[other.id].send({ type: 'pass' });
      } else if (G.phase === 'REVEAL_SHOWDOWN' || G.phase === 'COUP_SHOWDOWN' || G.phase === 'ACTION_BEAT') {
        cA.send({ type: 'continue' });
      } else if (G.phase === 'LOSE_INFLUENCE') {
        const loserId = G.loss.playerId;
        const stL = loserId === jA.youId ? curA : curB;
        const lp = stL.game.players.find(p => p.id === loserId);
        const card = lp.cards.find(c => !c.revealed);
        mapClient[loserId].send({ type: 'lose_card', cardId: card.id });
      }
      [curA, curB] = await Promise.all([
        cA.waitFor(m => m.type === 'state'),
        cB2.waitFor(m => m.type === 'state'),
      ]);
    }
    assert.equal(curA.game.phase, 'GAME_OVER', '2-player Blitz match finished cleanly');
    const totalWins = Object.values(curA.room.scores).reduce((a, b) => a + b, 0);
    assert.equal(totalWins, 1, 'Session scoreboard recorded 1 win');

    // 1-Click Rematch preserves session scoreboard!
    cA.clearInbox(); cB2.clearInbox();
    cA.send({ type: 'rematch' });
    const remA = await cA.waitFor(m => m.type === 'state' && m.game && m.game.turn === 1 && m.game.phase === 'ACTION_SELECT');
    assert.equal(Object.values(remA.room.scores).reduce((a, b) => a + b, 0), 1, 'Rematch preserves session wins!');
    console.log(`[PASS] Full 2-player WebSocket match (${steps} steps), Session Scoreboard & 1-Click Rematch verified`);

    // 5. Host transfer on leave
    cA.send({ type: 'back_to_lobby' });
    await cB2.waitFor(m => m.type === 'state' && m.room.status === 'lobby');
    cA.send({ type: 'leave_room' });
    const hostXfer = await cB2.waitFor(m => m.type === 'state' && m.room.hostId === jB.youId);
    assert.equal(hostXfer.room.hostId, jB.youId, 'Host automatically transferred to Guest when Host left');
    console.log('[PASS] Automatic Host Transfer on leave verified');

    // 6. Fast overlapping reconnect race (new WS joins with token BEFORE old WS finishes closing)
    const cB3 = await connectClient(port);
    cB3.send({ type: 'join_room', code: jA.code, token: jB.token, name: 'AMIGO' });
    const jB3 = await cB3.waitFor(m => m.type === 'joined');
    assert.equal(jB3.reconnected, true, 'Overlapping reconnect succeeded');
    await cB3.waitFor(m => m.type === 'state');
    // Wait briefly for server's close(4001) on cB2 to fire cB2's close handler on server
    await new Promise(r => setTimeout(r, 120));
    cB3.clearInbox();
    cB3.send({ type: 'update_config', botCount: 1 });
    const afterRace = await cB3.waitFor(m => m.type === 'state' && m.room.config.botCount === 1);
    const meAfterRace = afterRace.room.members.find(m => m.id === jB.youId);
    assert.equal(meAfterRace.connected, true, 'Active socket remained connected after stale socket closed');
    console.log('[PASS] Fast overlapping reconnect race verified (stale close cannot stomp active socket)');

    await cA.close();
    await cB2.close();
    await cB3.close();
    console.log('\n=== ALL MULTIPLAYER QA TESTS PASSED ===');
  } finally {
    await app.close();
  }
}

run().catch((err) => { console.error(err); process.exit(1); });
