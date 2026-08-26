import { useState } from "react";
import { ChevronIcon } from "./Icons.jsx";

export function ExitScreen({ onBack }) {
  const [blocked, setBlocked] = useState(false);

  function closeTab() {
    if (window.opener) {
      window.close();
      return;
    }

    setBlocked(true);
  }

  return (
    <section className="content-screen content-screen--exit">
      <div className="content-panel exit-panel">
        <p className="section-index" aria-hidden="true">SESSION COMPLETE</p>
        <h1>EXIT GAME?</h1>
        <p>
          Your best score and settings are already safe on this device. Most
          browsers only let a page close tabs that it opened itself.
        </p>
        {blocked ? (
          <p className="exit-note" role="status">
            This browser kept the tab open. You can close it safely whenever
            you are ready.
          </p>
        ) : null}
        <div className="exit-actions">
          <button className="primary-button" type="button" onClick={closeTab}>
            CLOSE TAB
          </button>
          <button className="secondary-button" type="button" onClick={onBack}>
            <ChevronIcon direction="left" />
            BACK
          </button>
        </div>
      </div>
    </section>
  );
}
