# So24

A companion app for So24 ("so two four"), a fast dice game for two players. Put one phone between you: the app keeps the time, the turns and the score, and turns the screen towards whoever is playing.

**Play:** https://so24-app.github.io/so24/

The app doesn't replace the game. You still need the board and the dice.

## What it does

- Three modes, by seconds per turn: Tactical (40), Standard (30) and Frenetic (20).
- 24 turns each, with a ticking sound in the last seconds. Tapping the timer pauses the match.
- Points from 1 to 5 with a tap, and an undo button.
- "No dice" for a player who has run out of dice, with the penalties worked out automatically.
- A short tutorial that can be skipped.
- English and Italian.

## How a match works

1. Choose a mode, put the phone between you and tap Start.
2. On your turn, move your dice and tap the points you score. Tap "Pass" before the time runs out.
3. When you run out of dice, tap "No dice" and pass. The other player keeps playing, but their extra turns cost points: 1 in total after one extra turn, 3 after two, 5 after three, and so on.
4. The match ends when both players are out of dice, or when everyone still playing has finished their 24th turn. The highest score after penalties wins, and equal scores are a tie.

## Development

Built with React, TypeScript, Vite and SCSS. You need Node.js 22 or newer.

```bash
npm install
npm run dev
```

The app opens at http://localhost:5173/so24/. To try it on a phone on the same Wi-Fi, run `npm run dev -- --host` and open the network address it prints.

| Command | What it does |
|---|---|
| `npm run dev` | Runs the app locally |
| `npm test` | Runs the tests: game rules, tutorial and translations |
| `npm run build` | Checks the types and builds the app into `dist/` |
| `npm run deploy` | Deletes `docs/` and replaces it with `dist/` |

### Where things are

| Path | Contents |
|---|---|
| `src/stores/gameState.ts` | Nearly all the game logic: turns, timer, points and penalties |
| `src/screens/` | One file per screen |
| `src/components/` | Buttons, texts and the other parts of the screens |
| `src/styles/` | Colours, fonts and the styles of every component |
| `src/locale/` | The English and Italian texts |
| `public/` | Sounds and the app icon |

To change a text, edit both files in `src/locale/`. A test checks that they have the same entries.

### Releasing

GitHub Pages serves the live site from the `docs/` folder on `main`.

1. Run `npm test`.
2. Run `npm run build`, then `npm run deploy`.
3. Commit `docs/` and push it to `main`. The site updates after a minute or two.

Don't keep anything else in `docs/`, because every release deletes it.

## Design decisions

[IMPROVEMENTS.md](IMPROVEMENTS.md) has the confirmed game rules, the design reference (colours, text and sizes), the reasons behind the design, and the ideas not decided yet.
