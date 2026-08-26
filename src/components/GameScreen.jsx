import { useCallback, useEffect, useRef, useState } from "react";
import {
  DIRECTIONS,
  createInitialGame,
  getEffectiveSpeed,
  getTickInterval,
  isOpposite,
  stepGame,
} from "../game/engine.js";
import { ControlStrip } from "./ControlStrip.jsx";
import { GameCanvas } from "./GameCanvas.jsx";
import { ChevronIcon, PauseIcon, PlayIcon } from "./Icons.jsx";

const keyDirections = {
  ArrowUp: "up",
  KeyW: "up",
  ArrowDown: "down",
  KeyS: "down",
  ArrowLeft: "left",
  KeyA: "left",
  ArrowRight: "right",
  KeyD: "right",
};

function DPadButton({ direction, disabled, onDirection }) {
  return (
    <button
      className={`dpad-button dpad-button--${direction}`}
      type="button"
      aria-label={`Move ${direction}`}
      disabled={disabled}
      onClick={() => onDirection(direction)}
    >
      <ChevronIcon direction={direction} />
    </button>
  );
}

export function GameScreen({ settings, bestScore, onBestScore, onMenu }) {
  const [game, setGame] = useState(createInitialGame);
  const [mode, setMode] = useState("playing");
  const gameRef = useRef(game);
  const modeRef = useRef(mode);
  const settingsRef = useRef(settings);
  const onBestScoreRef = useRef(onBestScore);
  const directionQueueRef = useRef([]);
  const audioContextRef = useRef(null);
  const overlayActionRef = useRef(null);

  settingsRef.current = settings;
  onBestScoreRef.current = onBestScore;

  const updateMode = useCallback((nextMode) => {
    modeRef.current = nextMode;
    setMode(nextMode);
  }, []);

  const playTone = useCallback((kind) => {
    if (!settingsRef.current.sound) {
      return;
    }

    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) {
        return;
      }

      const audioContext =
        audioContextRef.current ||
        new AudioContextClass({ latencyHint: "interactive" });
      audioContextRef.current = audioContext;
      if (audioContext.state === "suspended") {
        void audioContext.resume().catch(() => {});
      }

      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      const now = audioContext.currentTime;
      const isCollect = kind === "collect";

      oscillator.type = isCollect ? "triangle" : "square";
      oscillator.frequency.setValueAtTime(isCollect ? 440 : 118, now);
      if (isCollect) {
        oscillator.frequency.exponentialRampToValueAtTime(680, now + 0.08);
      }
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.07, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        now + (isCollect ? 0.11 : 0.2),
      );
      oscillator.connect(gain);
      gain.connect(audioContext.destination);
      oscillator.start(now);
      oscillator.stop(now + (isCollect ? 0.12 : 0.21));
    } catch {
      // Audio is optional; unsupported or blocked audio must not stop gameplay.
    }
  }, []);

  useEffect(
    () => () => {
      const audioContext = audioContextRef.current;
      if (audioContext && audioContext.state !== "closed") {
        void audioContext.close().catch(() => {});
      }
    },
    [],
  );

  const restart = useCallback(() => {
    const nextGame = createInitialGame();
    directionQueueRef.current = [];
    gameRef.current = nextGame;
    setGame(nextGame);
    updateMode("playing");
  }, [updateMode]);

  const queueDirection = useCallback((directionName) => {
    const direction = DIRECTIONS[directionName];
    if (
      !direction ||
      gameRef.current.status !== "playing" ||
      modeRef.current !== "playing"
    ) {
      return;
    }

    const queue = directionQueueRef.current;
    const reference = queue.at(-1) || gameRef.current.direction;
    const sameDirection =
      reference.x === direction.x && reference.y === direction.y;
    if (
      queue.length >= 2 ||
      sameDirection ||
      isOpposite(reference, direction)
    ) {
      return;
    }

    queue.push(direction);
  }, []);

  const togglePause = useCallback(() => {
    if (gameRef.current.status !== "playing") {
      restart();
      return;
    }

    updateMode(modeRef.current === "paused" ? "playing" : "paused");
  }, [restart, updateMode]);

  useEffect(() => {
    let frameId;
    let previousTime = performance.now();
    let accumulator = 0;

    function animate(currentTime) {
      const elapsed = Math.min(250, currentTime - previousTime);
      previousTime = currentTime;

      if (
        modeRef.current === "playing" &&
        gameRef.current.status === "playing"
      ) {
        accumulator += elapsed;
        let interval = getTickInterval(
          settingsRef.current.startingSpeed,
          gameRef.current.berries,
          settingsRef.current.autoRamp,
        );

        while (accumulator >= interval && gameRef.current.status === "playing") {
          accumulator -= interval;
          const queuedDirection = directionQueueRef.current.shift();
          const previous = gameRef.current;
          const next = stepGame(previous, queuedDirection);
          gameRef.current = next;
          setGame(next);

          if (
            (next.lastEvent === "eat" || next.lastEvent === "win") &&
            next.score !== previous.score
          ) {
            playTone("collect");
            onBestScoreRef.current(next.score);
          }

          if (next.status === "gameOver" && previous.status !== "gameOver") {
            playTone("collision");
            onBestScoreRef.current(next.score);
          }

          interval = getTickInterval(
            settingsRef.current.startingSpeed,
            next.berries,
            settingsRef.current.autoRamp,
          );
        }
      } else {
        accumulator = 0;
      }

      frameId = window.requestAnimationFrame(animate);
    }

    frameId = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frameId);
  }, [playTone]);

  useEffect(() => {
    function handleKeyDown(event) {
      const direction = keyDirections[event.code];
      const interactiveTarget =
        event.target instanceof HTMLElement
          ? event.target.closest("button, a, input, select, textarea")
          : null;

      if (event.code === "Space" && interactiveTarget) {
        return;
      }

      if (event.repeat && (direction || event.code === "Space")) {
        event.preventDefault();
        return;
      }

      if (direction) {
        event.preventDefault();
        queueDirection(direction);
        return;
      }

      if (event.code === "Space") {
        event.preventDefault();
        togglePause();
      }

      if (event.code === "Escape") {
        event.preventDefault();
        onMenu();
      }
    }

    function handleVisibilityChange() {
      if (document.hidden && gameRef.current.status === "playing") {
        updateMode("paused");
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [onMenu, queueDirection, togglePause, updateMode]);

  useEffect(() => {
    if (mode === "paused" || game.status !== "playing") {
      overlayActionRef.current?.focus({ preventScroll: true });
    }
  }, [game.status, mode]);

  const displayedBest = Math.max(bestScore, game.score);
  const effectiveSpeed = getEffectiveSpeed(
    settings.startingSpeed,
    game.berries,
    settings.autoRamp,
  );
  const gameOver = game.status === "gameOver";
  const won = game.status === "won";
  const finished = gameOver || won;
  const overlayActive = mode === "paused" || finished;

  return (
    <div className="game-screen">
      <section className="game-stage">
        <div className="game-board-wrap">
          <GameCanvas
            game={game}
            onDirection={overlayActive ? undefined : queueDirection}
            label={`Snake game board. Score ${game.score}.`}
          />

          {mode === "paused" && !finished ? (
            <div
              className="game-overlay"
              role="dialog"
              aria-label="Game paused"
              aria-modal="true"
            >
              <p>PAUSED</p>
              <button
                ref={overlayActionRef}
                className="primary-button"
                type="button"
                onClick={togglePause}
              >
                <PlayIcon />
                RESUME
              </button>
              <button className="overlay-link" type="button" onClick={onMenu}>
                MENU
              </button>
            </div>
          ) : null}

          {finished ? (
            <div
              className="game-overlay"
              role="dialog"
              aria-label={won ? "Game won" : "Game over"}
              aria-modal="true"
            >
              <p>{won ? "YOU WIN" : "GAME OVER"}</p>
              <strong>{game.score}</strong>
              <span>FINAL SCORE</span>
              <button
                ref={overlayActionRef}
                className="primary-button"
                type="button"
                onClick={restart}
              >
                <PlayIcon />
                PLAY AGAIN
              </button>
              <button className="overlay-link" type="button" onClick={onMenu}>
                MENU
              </button>
            </div>
          ) : null}
        </div>

        <aside
          className="game-hud"
          aria-label="Current game statistics"
          aria-hidden={overlayActive}
        >
          <div className="hud-stat">
            <span>SCORE</span>
            <strong data-testid="score" aria-live="polite">
              {game.score}
            </strong>
          </div>
          <div className="hud-stat">
            <span>BEST</span>
            <strong>{displayedBest}</strong>
          </div>
          <div className="hud-stat">
            <span>SPEED</span>
            <strong>{effectiveSpeed}</strong>
          </div>
          <button
            className="hud-pause"
            type="button"
            disabled={overlayActive}
            onClick={togglePause}
          >
            {mode === "paused" ? <PlayIcon /> : <PauseIcon />}
            {mode === "paused" ? "RESUME" : "PAUSE"}
          </button>
        </aside>
      </section>

      <div className="game-controls" aria-hidden={overlayActive}>
        <div className="dpad" aria-label="Touch direction controls">
          <DPadButton
            direction="up"
            disabled={overlayActive}
            onDirection={queueDirection}
          />
          <DPadButton
            direction="left"
            disabled={overlayActive}
            onDirection={queueDirection}
          />
          <span className="dpad-center" aria-hidden="true" />
          <DPadButton
            direction="right"
            disabled={overlayActive}
            onDirection={queueDirection}
          />
          <DPadButton
            direction="down"
            disabled={overlayActive}
            onDirection={queueDirection}
          />
        </div>
        <ControlStrip includeMenu />
      </div>
    </div>
  );
}
