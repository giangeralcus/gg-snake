import { useEffect, useRef } from "react";
import { DIRECTIONS } from "../game/engine.js";
import { ChevronIcon, PlayIcon } from "./Icons.jsx";
import { ControlStrip } from "./ControlStrip.jsx";
import { GameCanvas } from "./GameCanvas.jsx";

const previewGame = {
  snake: [
    { x: 13, y: 6 },
    { x: 12, y: 6 },
    { x: 11, y: 6 },
    { x: 10, y: 6 },
    { x: 9, y: 6 },
    { x: 8, y: 6 },
    { x: 7, y: 6 },
    { x: 7, y: 7 },
    { x: 7, y: 8 },
    { x: 7, y: 9 },
    { x: 7, y: 10 },
    { x: 8, y: 10 },
    { x: 9, y: 10 },
    { x: 10, y: 10 },
    { x: 11, y: 10 },
  ],
  food: { x: 15, y: 4 },
  direction: DIRECTIONS.right,
  score: 0,
  berries: 0,
  status: "playing",
};

const menuItems = [
  { label: "START", screen: "game", icon: "play" },
  { label: "ABOUT", screen: "about" },
  { label: "SETTINGS", screen: "settings" },
  { label: "EXIT", screen: "exit" },
];

export function MenuScreen({ onNavigate }) {
  const startRef = useRef(null);

  useEffect(() => {
    startRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <div className="menu-screen">
      <section className="menu-actions" aria-label="Main menu">
        {menuItems.map((item, index) => (
          <button
            ref={index === 0 ? startRef : null}
            key={item.label}
            className="menu-button"
            type="button"
            onClick={() => onNavigate(item.screen)}
          >
            <span className="menu-button__icon">
              {item.icon === "play" ? <PlayIcon /> : <ChevronIcon />}
            </span>
            <span>{item.label}</span>
            <span className="menu-button__ticks" aria-hidden="true" />
          </button>
        ))}
      </section>

      <section className="menu-preview" aria-label="Game preview">
        <GameCanvas
          game={previewGame}
          label="Preview of a chartreuse snake moving toward a coral berry"
        />
      </section>

      <ControlStrip />
    </div>
  );
}
