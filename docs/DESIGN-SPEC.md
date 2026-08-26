# GG Snake Design Spec

## Accepted concepts

- Main menu: `docs/design/menu-concept.png`
- Active gameplay: `docs/design/gameplay-concept.png`
- Settings: `docs/design/settings-concept.png`
- Production sprite atlas: `public/assets/snake-sprites.png`

## Direction

Premium retro handheld-console UI with a modern editorial layout. The surface is dark graphite, typography is warm white, gameplay uses a chartreuse snake and a coral berry accent, and the interface relies on thin technical borders instead of stacked cards.

## Design tokens

| Role | Value |
| --- | --- |
| Background | `#071219` |
| Deep background | `#03090d` |
| Surface | `#0b171d` |
| Text | `#f1ead2` |
| Muted text | `#a6a48f` |
| Accent | `#d4ec22` |
| Food accent | `#ff6656` |
| Border | `rgba(241, 234, 210, 0.34)` |
| Display type | Condensed local system stack |
| UI type | Monospace local system stack |
| Motion | 140–220 ms controls; requestAnimationFrame game rendering |

## Main-menu copy lock

Allowed above-the-fold copy: `GG SNAKE`, `START`, `ABOUT`, `SETTINGS`, `EXIT`, `ARROWS / WASD MOVE`, and `SPACE PAUSE`.

## States and behavior

- **Menu:** START is the initial focus, the four requested actions remain keyboard-accessible, and the board preview uses the same generated sprite atlas as gameplay.
- **Gameplay:** score, best score, effective speed, pause, keyboard controls, touch D-pad, pause overlay, and game-over actions.
- **Settings:** starting speed levels 1–5, optional speed ramp every five berries, sound toggle, save, and back.
- **About:** a short game description, rules, controls, local-storage disclosure, and the same `Gian` author credit used by gg-tetris.
- **Exit:** attempts to close the tab and shows a browser-safe fallback when automatic close is blocked.

## Responsive continuation

Desktop uses menu/game content beside the board. Mobile stacks content, preserves the square board, and exposes a large touch D-pad below it.

## Intentional implementation constraint

The generated concepts use a custom display face that is not shipped as a licensed font asset. The implementation uses a condensed local-system stack while preserving hierarchy, weight, spacing, and code-native text.
