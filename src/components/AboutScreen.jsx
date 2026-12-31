import { ChevronIcon } from "./Icons.jsx";

export function AboutScreen({ onBack }) {
  return (
    <section className="content-screen content-screen--about">
      <div className="content-panel">
        <p className="section-index" aria-hidden="true">01 / ABOUT</p>
        <h1>ABOUT</h1>
        <p className="about-lead">
          A fast little arcade loop: chase berries, grow longer, and keep your
          head clear of the wall and your own tail.
        </p>

        <div className="about-grid">
          <div>
            <h2>HOW TO PLAY</h2>
            <p>
              Every berry adds 10 points and one new segment. If Auto Ramp is
              on, the pace climbs after every five berries.
            </p>
          </div>
          <div>
            <h2>CONTROLS</h2>
            <p>
              Move with Arrow keys, WASD, swipe, or the touch D-pad. Press
              Space to pause and Escape to return to the menu.
            </p>
          </div>
          <div>
            <h2>YOUR DATA</h2>
            <p>
              Your best score and settings stay on this device. Nothing is
              uploaded and no account is required.
            </p>
          </div>
        </div>

        <div className="author-credit">
          <span>MADE BY</span>
          <strong>Gian Geralcus</strong>
          <a
            href="https://github.com/giangeralcus/gg-snake"
            target="_blank"
            rel="noreferrer"
          >
            github.com/giangeralcus/gg-snake
          </a>
        </div>

        <button className="secondary-button" type="button" onClick={onBack}>
          <ChevronIcon direction="left" />
          BACK
        </button>
      </div>
    </section>
  );
}
