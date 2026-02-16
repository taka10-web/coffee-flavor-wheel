import React from "react";
import { useFlavorStore } from "../../store/useFlavorStore";
import { getNode, getPath, getSiblings, resolveColor } from "../../utils/flavorTree";
import { tips } from "../../data/tips";
import { lexiconMap } from "../../data/lexicon";

interface FlavorDetailProps {
  flavorId: string;
  onClose?: () => void;
}

export const FlavorDetail: React.FC<FlavorDetailProps> = ({ flavorId, onClose }) => {
  const lang = useFlavorStore((s) => s.lang);
  const selectedFlavorIds = useFlavorStore((s) => s.selectedFlavorIds);
  const toggleSelection = useFlavorStore((s) => s.toggleSelection);
  const setActiveDetailId = useFlavorStore((s) => s.setActiveDetailId);
  const setFocusedFlavorId = useFlavorStore((s) => s.setFocusedFlavorId);

  const node = getNode(flavorId);
  if (!node) return null;

  const path = getPath(node);
  const siblings = getSiblings(node);
  const color = resolveColor(node);
  const isSelected = selectedFlavorIds.includes(flavorId);

  const name = lang === "ja" ? node.name_ja : node.name_en;
  const altName = lang === "ja" ? node.name_en : node.name_ja;

  // Lexicon entry (L3 only)
  const lexEntry = node.level === 3 ? lexiconMap.get(flavorId) : undefined;

  // Find matching tip
  const tip = tips.find(
    (t) =>
      (t.scope === "flavor" && t.target_id === flavorId) ||
      (t.scope === "category" && path.some((p) => p.id === t.target_id)) ||
      t.scope === "global"
  );

  const handleNavigate = (id: string) => {
    setActiveDetailId(id);
    setFocusedFlavorId(id);
  };

  return (
    <div className="detail-content">
      {/* Header */}
      <div className="detail-header">
        <div className="detail-color" style={{ background: color }} />
        <div>
          <h2 className="detail-name">{name}</h2>
          <p className="detail-alt-name">{altName}</p>
        </div>
        {onClose && (
          <button className="detail-close" onClick={onClose} aria-label="Close">
            ×
          </button>
        )}
      </div>

      {/* Path */}
      <div className="detail-section">
        <div className="detail-section-label">
          {lang === "ja" ? "階層" : "Hierarchy"}
        </div>
        <div className="detail-path">
          {path.map((p, i) => (
            <React.Fragment key={p.id}>
              {i > 0 && <span className="detail-path-sep">›</span>}
              <button
                className={`detail-path-item ${p.id === flavorId ? "detail-path-item--current" : ""}`}
                onClick={() => handleNavigate(p.id)}
              >
                {lang === "ja" ? p.name_ja : p.name_en}
              </button>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Synonyms */}
      {node.synonyms.length > 0 && (
        <div className="detail-section">
          <div className="detail-section-label">
            {lang === "ja" ? "同義語" : "Synonyms"}
          </div>
          <div className="detail-tags">
            {node.synonyms.map((syn) => (
              <span key={syn} className="detail-tag">
                {syn}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Lexicon: What is it? / Definition / When to use / References / Beginner tip */}
      {lexEntry && (
        <>
          {lexEntry.what_is_ja && (
            <div className="detail-section">
              <div className="detail-section-label">
                {lang === "ja" ? "これは何？" : "What Is It?"}
              </div>
              <p className="detail-lexicon-text">
                {lang === "ja" ? lexEntry.what_is_ja : lexEntry.what_is_en}
              </p>
            </div>
          )}

          <div className="detail-section">
            <div className="detail-section-label">
              {lang === "ja" ? "コーヒーにおける定義" : "Definition in Coffee"}
            </div>
            <p className="detail-lexicon-text">
              {lang === "ja" ? lexEntry.definition_ja : lexEntry.definition_en}
            </p>
          </div>

          <div className="detail-section">
            <div className="detail-section-label">
              {lang === "ja" ? "いつ使う？" : "When to Use"}
            </div>
            <p className="detail-lexicon-text">
              {lang === "ja" ? lexEntry.when_to_use_ja : lexEntry.when_to_use_en}
            </p>
          </div>

          {(lang === "ja" ? lexEntry.references_ja : lexEntry.references_en).length > 0 && (
            <div className="detail-section">
              <div className="detail-section-label">
                {lang === "ja" ? "基準サンプル" : "Reference Samples"}
              </div>
              <div className="detail-tags">
                {(lang === "ja" ? lexEntry.references_ja : lexEntry.references_en).map((ref, i) => (
                  <span key={i} className="detail-tag">{ref}</span>
                ))}
              </div>
            </div>
          )}

          {lexEntry.tip_ja && (
            <div className="detail-section detail-lexicon-tip">
              <div className="detail-section-label">
                {lang === "ja" ? "初心者ヒント" : "Beginner Tip"}
              </div>
              <p className="detail-lexicon-text">
                {lang === "ja" ? lexEntry.tip_ja : lexEntry.tip_en}
              </p>
            </div>
          )}
        </>
      )}

      {/* Siblings */}
      {siblings.length > 0 && (
        <div className="detail-section">
          <div className="detail-section-label">
            {lang === "ja" ? "関連フレーバー" : "Related Flavors"}
          </div>
          <div className="detail-tags">
            {siblings.map((sib) => (
              <button
                key={sib.id}
                className="detail-tag detail-tag--clickable"
                onClick={() => handleNavigate(sib.id)}
              >
                {lang === "ja" ? sib.name_ja : sib.name_en}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Tip */}
      {tip && (
        <div className="detail-section detail-tip">
          <div className="detail-section-label">💡 Tip</div>
          <p className="detail-tip-title">
            {lang === "ja" ? tip.title_ja : tip.title_en}
          </p>
          <p className="detail-tip-body">
            {lang === "ja" ? tip.body_ja : tip.body_en}
          </p>
          {tip.sources.map((src) => (
            <a
              key={src.url}
              href={src.url}
              target="_blank"
              rel="noopener noreferrer"
              className="detail-tip-source"
            >
              {src.title} ↗
            </a>
          ))}
        </div>
      )}

      {/* Select toggle */}
      <button
        className={`detail-select-btn ${isSelected ? "detail-select-btn--active" : ""}`}
        onClick={() => toggleSelection(flavorId)}
      >
        {isSelected
          ? lang === "ja"
            ? "選択を解除"
            : "Deselect"
          : lang === "ja"
            ? "選択に追加"
            : "Add to selection"}
      </button>
    </div>
  );
};
