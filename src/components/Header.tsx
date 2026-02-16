import React from "react";
import { useFlavorStore } from "../store/useFlavorStore";
import { SearchOverlay } from "./Search/SearchOverlay";
import "./Header.css";

export const Header: React.FC = () => {
  const soundEnabled = useFlavorStore((s) => s.soundEnabled);
  const toggleSound = useFlavorStore((s) => s.toggleSound);
  const lang = useFlavorStore((s) => s.lang);
  const toggleLang = useFlavorStore((s) => s.toggleLang);

  return (
    <header className="header">
      <SearchOverlay />

      <div className="header-actions">
        <button
          className="header-btn"
          onClick={toggleSound}
          aria-label={soundEnabled ? "Mute" : "Unmute"}
          title={soundEnabled ? "Sound ON" : "Sound OFF"}
        >
          {soundEnabled ? "🔊" : "🔇"}
        </button>

        <button
          className="header-btn header-lang-btn"
          onClick={toggleLang}
          aria-label="Toggle language"
          title={lang === "ja" ? "Switch to English" : "日本語に切替"}
        >
          {lang === "ja" ? "EN" : "JA"}
        </button>
      </div>
    </header>
  );
};
