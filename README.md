# COUP: A Corte da Traição — Servidor Online 24h

Multiplayer online autoritativo (Node.js + WebSocket) com visual anti-slop, 24 skins pixel-art, 5 retratos de rivais, áudio procedural 6/8, salas com código curto (`?sala=XXXX`), reconexão automática, placar da sessão e preenchimento híbrido com Bots.

## Rodar localmente (Linux / PC)
```bash
npm install
npm start
# Abra http://localhost:3000
```

## Rodar a suíte automatizada de testes multiplayer
```bash
npm test
```

## Deploy 24h Grátis (Render — 1 clique)
1. Clique diretamente neste link: **[Deploy no Render (Blueprint)](https://render.com/deploy?repo=https://github.com/diogoloreiro/coup-online)**
2. Faça login no Render (pode usar sua conta GitHub), dê um nome ao Blueprint e clique em **Apply**.
3. Em ~2 minutos você recebe uma URL `https://coup-online-xxxx.onrender.com` com HTTPS e `wss://` funcionando no PC e celular.

## Deploy 24h em São Paulo (Fly.io — baixa latência no Brasil)
```bash
fly launch --copy-config --region gru
fly deploy
```

## Deploy em qualquer VPS (Docker)
```bash
docker build -t coup-online .
docker run -d -p 3000:3000 --restart unless-stopped --name coup-online coup-online
```
