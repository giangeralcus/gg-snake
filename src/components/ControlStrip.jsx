export function KeyCap({ children, wide = false }) {
  return <span className={`keycap${wide ? " keycap--wide" : ""}`}>{children}</span>;
}
export function ControlStrip({ includeMenu = false }) {
  return (
    <footer className="control-strip" aria-label="Game controls">
      <div className="control-hint control-hint--move">
        <div className="mini-arrows" aria-hidden="true">
          <KeyCap>↑</KeyCap>
          <span>
            <KeyCap>←</KeyCap>
            <KeyCap>↓</KeyCap>
            <KeyCap>→</KeyCap>
          </span>
        </div>
        <span>ARROWS / WASD&nbsp; MOVE</span>
      </div>
      <div className="control-hint">
        <KeyCap wide>—</KeyCap>
        <span>SPACE&nbsp; PAUSE</span>
      </div>
      {includeMenu ? (
        <div className="control-hint">
          <KeyCap wide>ESC</KeyCap>
          <span>MENU</span>
        </div>
      ) : null}
    </footer>
  );
}
