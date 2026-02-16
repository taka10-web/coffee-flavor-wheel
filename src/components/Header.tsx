import React from "react";
import { useFlavorStore } from "../store/useFlavorStore";
import { SearchOverlay } from "./Search/SearchOverlay";
import "./Header.css";

export const Header: React.FC = () => {
  const soundEnabled = useFlavorStore((s) => s.soundEnabled);
  const toggleSound = useFlavorStore((s) => s.toggleSound);
  const lang = useFlavorStore((s) => s.lang);
  const toggleLang = useFlavorStore((s) => s.toggleLang);
  const theme = useFlavorStore((s) => s.theme);
  const toggleTheme = useFlavorStore((s) => s.toggleTheme);
  const viewMode = useFlavorStore((s) => s.viewMode);
  const setViewMode = useFlavorStore((s) => s.setViewMode);

  return (
    <header className="header">
      <SearchOverlay />

      <button
        className="header-btn"
        onClick={() => setViewMode(viewMode === "wheel" ? "lexicon" : "wheel")}
        aria-label={viewMode === "wheel" ? "Open Lexicon" : "Back to Wheel"}
        title={viewMode === "wheel"
          ? (lang === "ja" ? "レキシコン" : "Lexicon")
          : (lang === "ja" ? "ホイールに戻る" : "Back to Wheel")}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {viewMode === "wheel" ? (
            <>{/* Book icon */}
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
            </>
          ) : (
            <>{/* Back arrow */}
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </>
          )}
        </svg>
      </button>

      <div className="header-actions">
        <button
          className="header-btn"
          onClick={toggleTheme}
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          title={theme === "dark" ? "Light mode" : "Dark mode"}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {theme === "dark" ? (
              <>{/* Sun icon */}
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </>
            ) : (
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            )}
          </svg>
        </button>

        <button
          className="header-btn"
          onClick={toggleSound}
          aria-label={soundEnabled ? "Mute" : "Unmute"}
          title={soundEnabled ? "Sound ON" : "Sound OFF"}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {soundEnabled ? (
              <>{/* Volume on */}
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14" /><path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
              </>
            ) : (
              <>{/* Volume off */}
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <line x1="23" y1="9" x2="17" y2="15" /><line x1="17" y1="9" x2="23" y2="15" />
              </>
            )}
          </svg>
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
