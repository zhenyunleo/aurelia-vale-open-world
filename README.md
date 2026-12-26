# Aurelia Vale — The Sunken Crown

An original, complete open-world game that plays **offline in a desktop
browser from a single HTML file** — no build step, no libraries, no network
requests, no image or audio assets. Every tree, house, character and cloud
shadow is drawn by the game's own code.

You are the keeper-in-training of a valley whose crown sank when its three
Dawn Beacons went dark. Hear Elder Maren in Emberwick Village, gather Sun
Shards across the Vale, relight the beacons, and open the Crown Gate atop
Crownpeak Castle.

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/zhenyunleo/aurelia-vale-open-world/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/zhenyunleo/aurelia-vale-open-world/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

## Run it

Open `game/index.html` in a desktop browser (Chrome recommended). That is
all — it also works from `file://` with the network unplugged.

Optional entrypoint check (Node 22.18+):

```sh
node main.ts        # validates the entry, writes out/ + dossier.json
```

## How to play

| Input | Action |
|---|---|
| WASD / arrow keys | Walk the Vale |
| Shift | Sprint (stamina) |
| E | Talk to villagers, light beacons, read landmarks |
| F | Board / leave the **wind-skiff** — it crosses land and water |
| Mouse click | Cast a bolt of light (banishes shadow wisps) |
| Right-click | Mark a waypoint and walk the route |
| Space | Dash |
| M | Full labelled map of the Vale |
| H | Help overlay |
| T / R | Let time flow on / call new weather |

## The world

- **3800×2700 open world** with a winding river, Ford Bridge, Mirror Lake,
  Whisperwood forest, western peaks and a southern sea.
- **Landmarks:** Emberwick Village (fountain plaza, 14 houses), Crownpeak
  Castle with its Crown Gate, Tidewatch Lighthouse (rotating beam at
  night), the Old Windmill (turning sails), three Dawn Beacons.
- **People & creatures:** 10 named NPCs with their own lines and daily
  wanderings, grazing sheep, birds, fireflies, and shadow wisps that grow
  bold after dusk.
- **Quest chain:** speak → gather 8 Sun Shards (12 hidden) → relight
  3 beacons (3 shards each) → enter the Crown Gate. A golden dotted route,
  minimap and full map always show the way.
- **Living sky:** 7-minute day/night cycle with dawn, golden hour, stars
  and moon; clear, rain and fog weather; drifting cloud shadows; windows
  and beacons glow after dark.
- **HUD:** quest tracker, clock + weather, compass, minimap with route,
  health/stamina, shard/beacon/wisp counters, dialogue and toasts.

## Screenshots

Real renders of the game's own code at 1600×900, staged with the built-in
`?shot=` parameter (e.g. `game/index.html?shot=castle`), which places the
player, quest stage, time and weather at a playable moment:

1. `screenshots/01-emberwick-village.jpg` — morning in Emberwick Village:
   fountain plaza, villagers, the wind-skiff, quest HUD and minimap.
2. `screenshots/02-crownpeak-castle.jpg` — golden hour over the river:
   Ford Bridge, the lit Beacon of the Ford, Crownpeak Castle.
3. `screenshots/03-tidewatch-night.jpg` — rainy night at Tidewatch
   Lighthouse: rotating beam, lit beacon, fireflies, glowing windows.
4. `screenshots/04-vale-map.jpg` — the full map (M): every landmark,
   beacon, shard and the golden route.

## Layout (bounty submission structure)

```
main.ts            Node 22 entrypoint: validates + copies entry, writes dossier.json
LICENSE            MIT (OSI-approved)
README.md          this file
game/index.html    the complete game (single file, offline)
screenshots/       4 screenshots (1600×900 JPEG, each under the 256 KiB dossier cap)
vendor/makefun-game.ts  vendored from the bounty kit, byte-for-byte unchanged
                     (sha256 dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129);
                     main.ts writes the dossier through its buildDossier()
```

## Submission checklist (make.fun — "Make the best open world game")

- [x] Complete original open-world game, static files, offline, keyboard+mouse
- [x] Map, character, route, landmarks, task, world crossable on foot/vehicle
- [x] `main.ts` at repo root (Node 22), `game/index.html`, OSI `LICENSE`
- [x] 4 screenshots under `screenshots/`, real renders of the game's code
- [x] `vendor/makefun-game.ts` copied byte-for-byte from the kit (hash above);
      dossier written via its `buildDossier()`, verified locally with
      `node main.ts` (exit 0, dossier.json written)
- [ ] Public GitHub repo (created after the bounty opened) **or** source
      bundle, with the entry commit SHA
- [ ] AI coding-agent transcript bundle for the sessions that built it
      (kit CLI `bundle`, with personal details redacted as required)
- [ ] make.fun account + Solana wallet to sign the entry and claim
- [ ] Submit before **2026-12-27 00:00 UTC** (08:00 Asia/Shanghai);
      last submission counts (max 10/day, 20 total)

## Originality

Name, world, characters, dialogue, art and code are all original to this
entry. No commercial game's assets, names or layouts are used.
