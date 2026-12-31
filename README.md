# GG Snake

A polished, responsive Snake game for the browser. It combines classic grid-based gameplay with a premium retro-handheld interface and works on desktop, tablet, and mobile.

Made by **Gian Geralcus** · [github.com/giangeralcus/gg-snake](https://github.com/giangeralcus/gg-snake)

**Live game:** https://giangeralcus.github.io/gg-snake/

This game covers just the simple basics — feel free to fork it and continue developing it however you like.

## Features

- Main menu with Start, About, Settings, and Exit flows
- Five selectable starting-speed levels
- Optional automatic speed ramp every five berries
- Arrow keys, WASD, swipe, and touch D-pad controls
- Pause/resume, game-over, replay, and menu states
- Persistent best score and settings through local storage
- Optional synthesized sound effects with no audio downloads
- Responsive Canvas rendering and accessible HTML controls

## Run locally

```bash
npm install
npm run dev
```

Open the local URL shown by Vite.

## Verify

```bash
npm test
npm run build
```

## Controls

| Action | Desktop | Touch |
| --- | --- | --- |
| Move | Arrow keys or WASD | Swipe or D-pad |
| Pause / resume | Space | Pause button |
| Return to menu | Escape | Menu action in overlay |

## Project structure

```text
src/
  components/      React screens and Canvas renderer
  game/            Pure game engine, persistence, and unit tests
public/assets/     Brand mark and game sprite atlas
docs/              Design spec and UI mockups
```

The implementation uses HTML5 Canvas and `requestAnimationFrame`, keeping collision, movement, scoring, and speed logic independent from the renderer.

## License

[MIT](LICENSE)
