import { useCallback, useState } from "react";
import { AboutScreen } from "./components/AboutScreen.jsx";
import { Brand } from "./components/Brand.jsx";
import { ExitScreen } from "./components/ExitScreen.jsx";
import { GameScreen } from "./components/GameScreen.jsx";
import { MenuScreen } from "./components/MenuScreen.jsx";
import { SettingsScreen } from "./components/SettingsScreen.jsx";
import { loadProfile, saveProfile } from "./game/storage.js";

export function App() {
  const [screen, setScreen] = useState("menu");
  const [profile, setProfile] = useState(loadProfile);

  const navigate = useCallback((nextScreen) => {
    setScreen(nextScreen);
  }, []);

  const saveSettings = useCallback((settings) => {
    setProfile((current) => saveProfile({ ...current, settings }));
    setScreen("menu");
  }, []);

  const recordBestScore = useCallback((score) => {
    setProfile((current) => {
      if (score <= current.bestScore) {
        return current;
      }

      return saveProfile({ ...current, bestScore: score });
    });
  }, []);

  return (
    <div className={`app-shell app-shell--${screen}`}>
      <div className="app-chassis">
        <header className="app-header">
          <Brand />
          <div className="header-vents" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
        </header>

        <main className="app-main">
          {screen === "menu" ? (
            <MenuScreen onNavigate={navigate} />
          ) : null}
          {screen === "about" ? (
            <AboutScreen onBack={() => navigate("menu")} />
          ) : null}
          {screen === "settings" ? (
            <SettingsScreen
              settings={profile.settings}
              onBack={() => navigate("menu")}
              onSave={saveSettings}
            />
          ) : null}
          {screen === "game" ? (
            <GameScreen
              settings={profile.settings}
              bestScore={profile.bestScore}
              onBestScore={recordBestScore}
              onMenu={() => navigate("menu")}
            />
          ) : null}
          {screen === "exit" ? (
            <ExitScreen onBack={() => navigate("menu")} />
          ) : null}
        </main>
      </div>
    </div>
  );
}
