import { useEffect, useRef, useState } from "react";
import { GRID_SIZE } from "../game/engine.js";

const spriteUrl = `${import.meta.env.BASE_URL}assets/snake-sprites.png`;
const CANVAS_SIZE = 800;

const spriteSources = {
  head: [0, 0, 0.06, 0.05, 0.9, 0.88],
  body: [1, 0, 0.13, 0.07, 0.72, 0.84],
  tail: [0, 1, 0.06, 0.1, 0.82, 0.74],
  berry: [1, 1, 0.17, 0.07, 0.68, 0.86],
};

function directionAngle(direction) {
  return Math.atan2(direction.y, direction.x);
}

function getTailAngle(snake) {
  if (snake.length < 2) {
    return 0;
  }

  const tail = snake.at(-1);
  const previous = snake.at(-2);
  return Math.atan2(tail.y - previous.y, tail.x - previous.x) - Math.PI;
}

function drawAtlasSprite(context, image, type, x, y, cell, angle = 0) {
  const sourceWidth = image.naturalWidth / 2;
  const sourceHeight = image.naturalHeight / 2;
  const [sourceColumn, sourceRow, cropX, cropY, cropWidth, cropHeight] =
    spriteSources[type];
  const size = {
    head: [cell * 1.26, cell * 0.92],
    body: [cell * 0.94, cell * 0.94],
    tail: [cell * 1.14, cell * 0.88],
    berry: [cell * 1.05, cell * 1.05],
  }[type];

  context.save();
  context.translate(x + cell / 2, y + cell / 2);
  context.rotate(angle);
  context.drawImage(
    image,
    sourceColumn * sourceWidth + sourceWidth * cropX,
    sourceRow * sourceHeight + sourceHeight * cropY,
    sourceWidth * cropWidth,
    sourceHeight * cropHeight,
    -size[0] / 2,
    -size[1] / 2,
    size[0],
    size[1],
  );
  context.restore();
}

function drawBoard(canvas, game, image) {
  const context = canvas.getContext("2d");
  const cell = CANVAS_SIZE / GRID_SIZE;

  context.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
  context.fillStyle = "#071219";
  context.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

  context.save();
  context.strokeStyle = "rgba(241, 234, 210, 0.085)";
  context.lineWidth = 1;
  for (let line = 1; line < GRID_SIZE; line += 1) {
    const point = line * cell + 0.5;
    context.beginPath();
    context.moveTo(point, 0);
    context.lineTo(point, CANVAS_SIZE);
    context.stroke();
    context.beginPath();
    context.moveTo(0, point);
    context.lineTo(CANVAS_SIZE, point);
    context.stroke();
  }
  context.restore();

  if (!image) {
    return;
  }

  if (game.food) {
    drawAtlasSprite(
      context,
      image,
      "berry",
      game.food.x * cell,
      game.food.y * cell,
      cell,
    );
  }

  for (let index = game.snake.length - 1; index >= 0; index -= 1) {
    const segment = game.snake[index];
    const type =
      index === 0 ? "head" : index === game.snake.length - 1 ? "tail" : "body";
    const angle =
      type === "head"
        ? directionAngle(game.direction)
        : type === "tail"
          ? getTailAngle(game.snake)
          : 0;

    drawAtlasSprite(
      context,
      image,
      type,
      segment.x * cell,
      segment.y * cell,
      cell,
      angle,
    );
  }
}

export function GameCanvas({ game, onDirection, label }) {
  const canvasRef = useRef(null);
  const pointerStartRef = useRef(null);
  const [sprite, setSprite] = useState(null);

  useEffect(() => {
    const image = new Image();
    let active = true;
    image.decoding = "async";
    image.addEventListener(
      "load",
      () => {
        if (active) {
          setSprite(image);
        }
      },
      { once: true },
    );
    image.src = spriteUrl;

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (canvasRef.current) {
      drawBoard(canvasRef.current, game, sprite);
    }
  }, [game, sprite]);

  function handlePointerDown(event) {
    pointerStartRef.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  }

  function handlePointerUp(event) {
    const start = pointerStartRef.current;
    pointerStartRef.current = null;
    if (!start || !onDirection) {
      return;
    }

    const deltaX = event.clientX - start.x;
    const deltaY = event.clientY - start.y;
    if (Math.max(Math.abs(deltaX), Math.abs(deltaY)) < 24) {
      return;
    }

    onDirection(
      Math.abs(deltaX) > Math.abs(deltaY)
        ? deltaX > 0
          ? "right"
          : "left"
        : deltaY > 0
          ? "down"
          : "up",
    );
  }

  return (
    <div className="board-frame">
      <span className="board-corner board-corner--tl" aria-hidden="true" />
      <span className="board-corner board-corner--tr" aria-hidden="true" />
      <span className="board-corner board-corner--bl" aria-hidden="true" />
      <span className="board-corner board-corner--br" aria-hidden="true" />
      <canvas
        ref={canvasRef}
        className={`game-canvas${onDirection ? " game-canvas--interactive" : ""}`}
        width={CANVAS_SIZE}
        height={CANVAS_SIZE}
        role="img"
        aria-label={label}
        onPointerDown={onDirection ? handlePointerDown : undefined}
        onPointerUp={onDirection ? handlePointerUp : undefined}
      />
    </div>
  );
}
