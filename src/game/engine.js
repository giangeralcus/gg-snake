export const GRID_SIZE = 20;

export const DIRECTIONS = Object.freeze({
  up: Object.freeze({ x: 0, y: -1, name: "up" }),
  down: Object.freeze({ x: 0, y: 1, name: "down" }),
  left: Object.freeze({ x: -1, y: 0, name: "left" }),
  right: Object.freeze({ x: 1, y: 0, name: "right" }),
});

export const SPEED_INTERVALS = Object.freeze({
  1: 230,
  2: 190,
  3: 155,
  4: 122,
  5: 94,
});

const STARTING_SNAKE = Object.freeze([
  Object.freeze({ x: 10, y: 10 }),
  Object.freeze({ x: 9, y: 10 }),
  Object.freeze({ x: 8, y: 10 }),
  Object.freeze({ x: 7, y: 10 }),
]);

export function sameCell(a, b) {
  return a.x === b.x && a.y === b.y;
}
export function isOpposite(first, second) {
  return first.x + second.x === 0 && first.y + second.y === 0;
}

export function spawnFood(snake, random = Math.random) {
  const occupied = new Set(snake.map(({ x, y }) => `${x}:${y}`));
  const openCells = [];

  for (let y = 0; y < GRID_SIZE; y += 1) {
    for (let x = 0; x < GRID_SIZE; x += 1) {
      if (!occupied.has(`${x}:${y}`)) {
        openCells.push({ x, y });
      }
    }
  }

  if (openCells.length === 0) {
    return null;
  }

  const index = Math.min(
    openCells.length - 1,
    Math.floor(random() * openCells.length),
  );

  return openCells[index];
}

export function createInitialGame(random = Math.random) {
  const snake = STARTING_SNAKE.map((segment) => ({ ...segment }));

  return {
    snake,
    direction: DIRECTIONS.right,
    food: spawnFood(snake, random),
    score: 0,
    berries: 0,
    status: "playing",
    lastEvent: "start",
  };
}

export function stepGame(state, requestedDirection, random = Math.random) {
  if (state.status !== "playing") {
    return state;
  }

  const direction =
    requestedDirection && !isOpposite(state.direction, requestedDirection)
      ? requestedDirection
      : state.direction;

  const nextHead = {
    x: state.snake[0].x + direction.x,
    y: state.snake[0].y + direction.y,
  };

  const hitWall =
    nextHead.x < 0 ||
    nextHead.x >= GRID_SIZE ||
    nextHead.y < 0 ||
    nextHead.y >= GRID_SIZE;

  if (hitWall) {
    return {
      ...state,
      direction,
      status: "gameOver",
      lastEvent: "collision",
    };
  }

  const ate = state.food ? sameCell(nextHead, state.food) : false;
  const collisionBody = ate ? state.snake : state.snake.slice(0, -1);
  const hitSelf = collisionBody.some((segment) => sameCell(segment, nextHead));

  if (hitSelf) {
    return {
      ...state,
      direction,
      status: "gameOver",
      lastEvent: "collision",
    };
  }

  const snake = [nextHead, ...state.snake];
  if (!ate) {
    snake.pop();
  }

  const food = ate ? spawnFood(snake, random) : state.food;
  const won = ate && food === null;

  return {
    ...state,
    snake,
    direction,
    food,
    score: ate ? state.score + 10 : state.score,
    berries: ate ? state.berries + 1 : state.berries,
    status: won ? "won" : state.status,
    lastEvent: won ? "win" : ate ? "eat" : "move",
  };
}

export function getEffectiveSpeed(startingSpeed, berries, autoRamp) {
  const base = Math.min(5, Math.max(1, Number(startingSpeed) || 3));
  const ramps = autoRamp ? Math.floor(berries / 5) : 0;
  return Math.min(9, base + ramps);
}

export function getTickInterval(startingSpeed, berries, autoRamp) {
  const base = Math.min(5, Math.max(1, Number(startingSpeed) || 3));
  const ramps = autoRamp ? Math.floor(berries / 5) : 0;
  return Math.max(58, SPEED_INTERVALS[base] - ramps * 12);
}
