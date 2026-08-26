# GG Snake

A polished, responsive Snake game for the browser. It combines classic grid-based gameplay with a premium retro-handheld interface and works on desktop, tablet, and mobile.

Author: **Gian** · [github.com/giangeralcus/gg-snake](https://github.com/giangeralcus/gg-snake)

**Live game:** https://giangeralcus.github.io/gg-snake/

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
public/assets/      Generated production game art
docs/design/        Accepted visual concepts
```

The implementation uses HTML5 Canvas and `requestAnimationFrame`, while keeping collision, movement, scoring, and speed logic independent from the renderer. The design and game assets were generated specifically for this project and are committed with the source.

## Research references

- [MDN Canvas tutorial](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial)
- [MDN requestAnimationFrame](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame)
- [MDN Web Storage API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API)
- [Cleanly separated Canvas Snake example](https://github.com/varshney-himanshu/snake-game-js)
- [Responsive Snake controls and settings example](https://github.com/kyroskoh/snake-game)

## License

[MIT](LICENSE)
