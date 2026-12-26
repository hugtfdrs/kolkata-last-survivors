# Proloy: Behala to Esplanade (Kolkata: The Last Survivors)

A low-poly 3D World War Z-style zombie apocalypse survival web game built for **Desktop & Mobile**, set across Kolkata with **Bengali storytelling, animated movie intro, unique per-character Bengali voice packs, 6 heroes, 6 swappable 3D weapons, 10 Story Chapters, 6 Deathmatch arenas, NPC vendor stall, satirical bosses, AI squadmates, and a 4-player LAN co-op server**.

## Quick Start (Any PC or Antigravity Account)

```bash
npm install
npm run dev
```

Open `http://localhost:5173` on desktop, or open the **Network** URL printed by Vite on your phone (same Wi-Fi).

## 4-Player LAN Co-op Multiplayer

```bash
npm run lan
```

The server prints your host PC's `ws://<HOST-IP>:8080` address. In the game lobby, select **LAN 4P CO-OP**, paste that URL, and click **CONNECT**.

## Production Build

```bash
npm run build
```

Deploy the `dist/` folder directly to Netlify, Vercel, or GitHub Pages.

## Project Structure

- `index.html` — Intro movie, 3D Hero/Weapon Studio, Lobby, HUD, Shop & Overlays
- `src/main.js` — Three.js 3D engine, WWZ swarm AI, combat, squad bots, LAN WebSocket client & touch controls
- `src/data.js` — 6 heroes, 6 weapons, dual wardrobe, 10 Story Chapters (Behala → Esplanade), 6 maps, NPC shop, Bengali banter
- `src/selector3d.js` — Live 360° 3D Character, Weapon & Wardrobe turntable studio
- `src/wwzAssets.js` — Colonial red-brick Kolkata buildings, louvered shutters, emergency vans, burning barrels, sandbags, ash particles & scary hunched/Brute/Boss zombies
- `src/introMovie.js` — Cinematic animated dusk Kolkata storytelling movie intro
- `src/audio.js` — Procedural Web Audio SFX & dynamic boss drone
- `src/textures.js` — Canvas-generated road, sky & Bengali signboard textures
- `src/style.css` — Responsive desktop + phone touch UI
- `server/lan-server.js` — 4-player LAN WebSocket server (`ws`)
- `public/assets/kolkata-game-concept.png` — Concept art
- `public/audio/` — Mastered Bengali intro (`kolkata_intro_bn_master.mp3`), BGM loops, SFX, slang banter & all 6 heroes' unique Bengali voice packs (`public/audio/chars/`)
- `BLUEPRINT.md` — Full game design & audio cue sheet blueprint
