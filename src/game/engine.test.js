import { describe, expect, it } from "vitest";
import {
  DIRECTIONS,
  createInitialGame,
  getEffectiveSpeed,
  spawnFood,
  stepGame,
} from "./engine.js";

describe("snake engine", () => {
  it("moves one cell in the active direction", () => {
    const game = createInitialGame(() => 0);
    const next = stepGame(game, DIRECTIONS.right, () => 0);

    expect(next.snake[0]).toEqual({ x: 11, y: 10 });
    expect(next.snake).toHaveLength(game.snake.length);
  });

  it("rejects an immediate 180-degree turn", () => {
    const game = createInitialGame(() => 0);
    const next = stepGame(game, DIRECTIONS.left, () => 0);

    expect(next.direction).toBe(DIRECTIONS.right);
    expect(next.snake[0]).toEqual({ x: 11, y: 10 });
  });

  it("grows and scores when the head reaches food", () => {
    const game = {
      ...createInitialGame(() => 0),
      food: { x: 11, y: 10 },
    };
    const next = stepGame(game, DIRECTIONS.right, () => 0);

    expect(next.score).toBe(10);
    expect(next.berries).toBe(1);
    expect(next.snake).toHaveLength(game.snake.length + 1);
    expect(next.lastEvent).toBe("eat");
  });

  it("ends the game when the snake reaches a wall", () => {
    const game = {
      ...createInitialGame(() => 0),
      snake: [
        { x: 19, y: 4 },
        { x: 18, y: 4 },
      ],
      direction: DIRECTIONS.right,
    };
    const next = stepGame(game, DIRECTIONS.right, () => 0);

    expect(next.status).toBe("gameOver");
    expect(next.lastEvent).toBe("collision");
  });

  it("ends the game when the snake reaches its own body", () => {
    const game = {
      ...createInitialGame(() => 0),
      snake: [
        { x: 5, y: 5 },
        { x: 5, y: 6 },
        { x: 4, y: 6 },
        { x: 4, y: 5 },
      ],
      direction: DIRECTIONS.left,
      food: { x: 10, y: 10 },
    };
    const next = stepGame(game, DIRECTIONS.down, () => 0);

    expect(next.status).toBe("gameOver");
    expect(next.lastEvent).toBe("collision");
  });

  it("allows the head to enter the cell vacated by the tail", () => {
    const game = {
      ...createInitialGame(() => 0),
      snake: [
        { x: 5, y: 5 },
        { x: 5, y: 6 },
        { x: 4, y: 6 },
        { x: 4, y: 5 },
      ],
      direction: DIRECTIONS.up,
      food: { x: 10, y: 10 },
    };
    const next = stepGame(game, DIRECTIONS.left, () => 0);

    expect(next.status).toBe("playing");
    expect(next.snake[0]).toEqual({ x: 4, y: 5 });
  });

  it("never spawns food on the snake", () => {
    const snake = [
      { x: 0, y: 0 },
      { x: 1, y: 0 },
    ];

    expect(spawnFood(snake, () => 0)).toEqual({ x: 2, y: 0 });
  });

  it("ramps speed after each five berries and caps the display level", () => {
    expect(getEffectiveSpeed(3, 0, true)).toBe(3);
    expect(getEffectiveSpeed(3, 5, true)).toBe(4);
    expect(getEffectiveSpeed(5, 100, true)).toBe(9);
    expect(getEffectiveSpeed(2, 100, false)).toBe(2);
  });

  it("marks the run won after filling the final open cell", () => {
    const snake = [];
    for (let y = 0; y < 20; y += 1) {
      for (let x = 0; x < 20; x += 1) {
        if (x !== 1 || y !== 0) {
          snake.push({ x, y });
        }
      }
    }
    const headIndex = snake.findIndex(({ x, y }) => x === 0 && y === 0);
    const [head] = snake.splice(headIndex, 1);
    snake.unshift(head);

    const game = {
      ...createInitialGame(() => 0),
      snake,
      direction: DIRECTIONS.right,
      food: { x: 1, y: 0 },
    };
    const next = stepGame(game, DIRECTIONS.right, () => 0);

    expect(next.status).toBe("won");
    expect(next.food).toBeNull();
    expect(next.snake).toHaveLength(400);
  });
});
