import React, { useRef, useEffect } from "react";
import { useFlavorStore } from "../../store/useFlavorStore";
import { useSearchIndex } from "../../hooks/useSearchIndex";
import { getPath, resolveColor } from "../../utils/flavorTree";
import "./Search.css";

export const SearchOverlay: React.FC = () => {
  const query = useFlavorStore((s) => s.query);
  const setQuery = useFlavorStore((s) => s.setQuery);
  const searchActive = useFlavorStore((s) => s.searchActive);
  const setSearchActive = useFlavorStore((s) => s.setSearchActive);
  const setActiveDetailId = useFlavorStore((s) => s.setActiveDetailId);
  const setFocusedFlavorId = useFlavorStore((s) => s.setFocusedFlavorId);
  const lang = useFlavorStore((s) => s.lang);

  const search = useSearchIndex();
  const inputRef = useRef<HTMLInputElement>(null);

  const results = query ? search(query).slice(0, 12) : [];

  useEffect(() => {
    if (searchActive && inputRef.current) {
      inputRef.current.focus();
    }
  }, [searchActive]);

  const handleSelect = (id: string) => {
    setFocusedFlavorId(id);
    setActiveDetailId(id);
    setSearchActive(false);
    setQuery("");
    inputRef.current?.blur();
  };

  const handleInputFocus = () => {
    setSearchActive(true);
  };

  const handleClose = () => {
    setSearchActive(false);
    setQuery("");
    inputRef.current?.blur();
  };

  return (
    <>
      <div className={`search-bar ${searchActive ? "search-bar--active" : ""}`}>
        <svg
          className="search-icon"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          ref={inputRef}
          type="text"
          className="search-input"
          placeholder={lang === "ja" ? "フレーバーを検索..." : "Search flavors..."}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={handleInputFocus}
        />
        {searchActive && (
          <button className="search-close" onClick={handleClose}>
            ×
          </button>
        )}
      </div>

      {searchActive && (
        <div className="search-overlay" onClick={handleClose}>
          <div className="search-results" onClick={(e) => e.stopPropagation()}>
            {query && results.length === 0 && (
              <div className="search-empty">
                {lang === "ja" ? "見つかりませんでした" : "No results found"}
              </div>
            )}
            {results.map((node) => {
              const path = getPath(node);
              const pathStr = path
                .slice(0, -1)
                .map((p) => (lang === "ja" ? p.name_ja : p.name_en))
                .join(" › ");
              const color = resolveColor(node);

              return (
                <button
                  key={node.id}
                  className="search-result-item"
                  onClick={() => handleSelect(node.id)}
                >
                  <span
                    className="search-result-dot"
                    style={{ background: color }}
                  />
                  <div className="search-result-text">
                    <span className="search-result-name">
                      {node.name_ja} / {node.name_en}
                    </span>
                    {pathStr && (
                      <span className="search-result-path">{pathStr}</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
};
