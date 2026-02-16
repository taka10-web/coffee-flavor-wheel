import React from "react";
import { FlavorDetail } from "./FlavorDetail";
import { useFlavorStore } from "../../store/useFlavorStore";
import "./Detail.css";

export const SidePanel: React.FC = () => {
  const activeDetailId = useFlavorStore((s) => s.activeDetailId);
  const lang = useFlavorStore((s) => s.lang);

  return (
    <div className="side-panel">
      {activeDetailId ? (
        <FlavorDetail flavorId={activeDetailId} />
      ) : (
        <div className="side-panel-empty">
          <p>
            {lang === "ja"
              ? "セグメントをクリックして詳細を表示"
              : "Click a segment to view details"}
          </p>
        </div>
      )}
    </div>
  );
};
