import React from "react";
import { useFlavorStore } from "../../store/useFlavorStore";
import { getNode } from "../../utils/flavorTree";
import "./ChipBar.css";

export const ChipBar: React.FC = () => {
  const selectedFlavorIds = useFlavorStore((s) => s.selectedFlavorIds);
  const removeSelection = useFlavorStore((s) => s.removeSelection);
  const setActiveDetailId = useFlavorStore((s) => s.setActiveDetailId);
  const lang = useFlavorStore((s) => s.lang);

  if (selectedFlavorIds.length === 0) return null;

  return (
    <div className="chipbar">
      <div className="chipbar-scroll">
        {selectedFlavorIds.map((id) => {
          const node = getNode(id);
          if (!node) return null;
          const label = lang === "ja" ? node.name_ja : node.name_en;
          return (
            <div
              key={id}
              className="chip"
              onClick={() => setActiveDetailId(id)}
            >
              <span className="chip-label">{label}</span>
              <button
                className="chip-remove"
                onClick={(e) => {
                  e.stopPropagation();
                  removeSelection(id);
                }}
                aria-label={`Remove ${label}`}
              >
                ×
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
