export function ChevronIcon({ direction = "right" }) {
  const rotation = {
    up: -90,
    right: 0,
    down: 90,
    left: 180,
  }[direction];

  return (
    <svg
      className="icon"
      viewBox="0 0 24 24"
      aria-hidden="true"
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      <path d="M8 4.75 15.25 12 8 19.25" />
    </svg>
  );
}
export function PauseIcon() {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8.25 5.5v13M15.75 5.5v13" />
    </svg>
  );
}

export function PlayIcon() {
  return (
    <svg className="icon icon--filled" viewBox="0 0 24 24" aria-hidden="true">
      <path d="m7.25 4.75 11 7.25-11 7.25Z" />
    </svg>
  );
}
