import React from "react";
import type { LexiconEntry } from "../../data/lexicon";
import type { FlavorNode } from "../../data/types";
import { resolveColor } from "../../utils/flavorTree";
import { useFlavorStore } from "../../store/useFlavorStore";

interface FlavorEntryProps {
  node: FlavorNode;
  entry: LexiconEntry;
  lang: "ja" | "en";
}

const FlavorEntryInner: React.FC<FlavorEntryProps> = ({ node, entry, lang }) => {
  const setViewMode = useFlavorStore((s) => s.setViewMode);
  const setFocusedFlavorId = useFlavorStore((s) => s.setFocusedFlavorId);
  const color = resolveColor(node);

  const whatIs = lang === "ja" ? entry.what_is_ja : entry.what_is_en;
  const definition = lang === "ja" ? entry.definition_ja : entry.definition_en;
  const whenToUse = lang === "ja" ? entry.when_to_use_ja : entry.when_to_use_en;
  const references = lang === "ja" ? entry.references_ja : entry.references_en;
  const tip = lang === "ja" ? entry.tip_ja : entry.tip_en;
  const label = lang === "ja" ? node.name_ja : node.name_en;
  const subLabel = lang === "ja" ? node.name_en : node.name_ja;

  const handleViewInWheel = () => {
    setFocusedFlavorId(node.id);
    setViewMode("wheel");
  };

  return (
    <article className="flavor-entry">
      <div className="flavor-entry-header">
        <span className="flavor-entry-color" style={{ background: color }} />
        <h3 className="flavor-entry-name">
          {label}
          <span className="flavor-entry-name-sub">{subLabel}</span>
        </h3>
      </div>

      {whatIs && (
        <div className="flavor-entry-section">
          <p className="flavor-entry-label">
            {lang === "ja" ? "これは何？" : "What Is It?"}
          </p>
          <p className="flavor-entry-text">{whatIs}</p>
        </div>
      )}

      <div className="flavor-entry-section">
        <p className="flavor-entry-label">
          {lang === "ja" ? "コーヒーにおける定義" : "Definition in Coffee"}
        </p>
        <p className="flavor-entry-text">{definition}</p>
      </div>

      <div className="flavor-entry-section">
        <p className="flavor-entry-label">
          {lang === "ja" ? "いつ使う？" : "When to Use"}
        </p>
        <p className="flavor-entry-text">{whenToUse}</p>
      </div>

      {references.length > 0 && (
        <div className="flavor-entry-section">
          <p className="flavor-entry-label">
            {lang === "ja" ? "基準サンプル" : "Reference Samples"}
          </p>
          <ul className="flavor-entry-refs">
            {references.map((ref, i) => (
              <li key={i} className="flavor-entry-ref">{ref}</li>
            ))}
          </ul>
        </div>
      )}

      {tip && (
        <div className="flavor-entry-tip">
          <p className="flavor-entry-label">
            {lang === "ja" ? "初心者ヒント" : "Beginner Tip"}
          </p>
          <p className="flavor-entry-text">{tip}</p>
        </div>
      )}

      <div className="flavor-entry-footer">
        <span className="flavor-entry-link" onClick={handleViewInWheel}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <circle cx="12" cy="12" r="6" />
            <circle cx="12" cy="12" r="2" />
          </svg>
          {lang === "ja" ? "ホイールで見る" : "View in Wheel"}
        </span>
      </div>
    </article>
  );
};

export const FlavorEntry = React.memo(FlavorEntryInner);
