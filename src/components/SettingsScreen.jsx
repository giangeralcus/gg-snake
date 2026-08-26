import { useState } from "react";
import { ChevronIcon } from "./Icons.jsx";

function Toggle({ checked, label, help, onChange }) {
  return (
    <div className="setting-row">
      <div>
        <h2>{label}</h2>
        {help ? <p>{help}</p> : null}
      </div>
      <button
        className="toggle"
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={`${label}: ${checked ? "on" : "off"}`}
        onClick={() => onChange(!checked)}
      >
        <span className="toggle__status">{checked ? "ON" : "OFF"}</span>
        <span className="toggle__track" aria-hidden="true">
          <span className="toggle__thumb" />
        </span>
      </button>
    </div>
  );
}
export function SettingsScreen({ settings, onSave, onBack }) {
  const [draft, setDraft] = useState(settings);

  return (
    <section className="content-screen content-screen--settings">
      <form
        className="content-panel settings-panel"
        onSubmit={(event) => {
          event.preventDefault();
          onSave(draft);
        }}
      >
        <h1>SETTINGS</h1>

        <fieldset className="speed-setting">
          <legend>STARTING SPEED</legend>
          <div className="speed-options">
            {[1, 2, 3, 4, 5].map((speed) => (
              <button
                key={speed}
                className="speed-option"
                type="button"
                aria-pressed={draft.startingSpeed === speed}
                onClick={() =>
                  setDraft((current) => ({
                    ...current,
                    startingSpeed: speed,
                  }))
                }
              >
                {speed}
              </button>
            ))}
          </div>
          <p>1 RELAXED&nbsp; · &nbsp;5 RUTHLESS</p>
        </fieldset>

        <Toggle
          checked={draft.autoRamp}
          label="AUTO RAMP"
          help="SPEED UP EVERY 5 BERRIES"
          onChange={(autoRamp) =>
            setDraft((current) => ({ ...current, autoRamp }))
          }
        />
        <Toggle
          checked={draft.sound}
          label="SOUND"
          onChange={(sound) => setDraft((current) => ({ ...current, sound }))}
        />

        <div className="settings-actions">
          <button className="primary-button" type="submit">
            SAVE SETTINGS
          </button>
          <button className="secondary-button" type="button" onClick={onBack}>
            <ChevronIcon direction="left" />
            BACK
          </button>
        </div>
      </form>
    </section>
  );
}
