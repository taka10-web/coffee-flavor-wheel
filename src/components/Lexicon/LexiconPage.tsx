import React, { useRef, useCallback } from "react";
import { FlavorEntry } from "./FlavorEntry";
import { lexiconMap } from "../../data/lexicon";
import { getL1Nodes, getChildren, resolveColor } from "../../utils/flavorTree";
import { useFlavorStore } from "../../store/useFlavorStore";
import "./Lexicon.css";

export const LexiconPage: React.FC = () => {
  const lang = useFlavorStore((s) => s.lang);
  const navRef = useRef<HTMLDivElement>(null);
  const l1Nodes = getL1Nodes();

  const scrollToCategory = useCallback((id: string) => {
    const el = document.getElementById(`lexicon-${id}`);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <div className="lexicon-page">
      <div className="lexicon-container">
        {/* Intro */}
        <section className="lexicon-intro">
          <h1 className="lexicon-title">
            {lang === "ja" ? "フレーバーレキシコン" : "Flavor Lexicon"}
          </h1>
          <p className="lexicon-subtitle">
            {lang === "ja"
              ? "WCR Sensory Lexicon 2.0 に基づくコーヒーフレーバーガイド"
              : "Coffee flavor guide based on WCR Sensory Lexicon 2.0"}
          </p>
          <div className="lexicon-intro-body">
            <p>
              {lang === "ja"
                ? "コーヒーのフレーバーを言葉にするのは難しいと感じていませんか？このレキシコンでは、World Coffee Research（WCR）が定義した標準的な語彙を使って、各フレーバーの意味・使い方・基準サンプルを解説します。カッピングやテイスティングで「この味をどう表現すればいいか」と迷ったときのガイドとしてお使いください。"
                : "Struggling to put coffee flavors into words? This lexicon explains each flavor using standardized vocabulary defined by World Coffee Research (WCR) — including definitions, usage tips, and reference samples. Use it as your guide when cupping or tasting."}
            </p>
            <p>
              {lang === "ja"
                ? "ホイールの外周（L3）にあるフレーバーほど具体的です。中心から外側へ読むことで、大まかなカテゴリから具体的な表現へと絞り込むことができます。"
                : "Flavors on the outer ring (L3) are the most specific. Reading from center to edge helps you narrow down from broad categories to precise descriptors."}
            </p>
          </div>
        </section>

        {/* Category Nav */}
        <nav className="lexicon-nav" ref={navRef}>
          {l1Nodes.map((l1) => (
            <button
              key={l1.id}
              className="lexicon-nav-item"
              style={{ borderLeftColor: l1.color ?? "#888" }}
              onClick={() => scrollToCategory(l1.id)}
            >
              {lang === "ja" ? l1.name_ja : l1.name_en}
            </button>
          ))}
        </nav>

        {/* Category Sections */}
        {l1Nodes.map((l1) => {
          const l2Nodes = getChildren(l1.id);
          return (
            <section
              key={l1.id}
              id={`lexicon-${l1.id}`}
              className="category-section"
            >
              <div
                className="category-header"
                style={{ borderLeftColor: l1.color ?? "#888" }}
              >
                <h2 className="category-title">
                  {lang === "ja" ? l1.name_ja : l1.name_en}
                </h2>
              </div>

              {l2Nodes.map((l2) => {
                const l3Nodes = getChildren(l2.id);
                const l2Color = resolveColor(l2);
                return (
                  <div key={l2.id} className="category-l2-group">
                    <p className="category-l2-label">
                      <span
                        className="category-l2-dot"
                        style={{ background: l2Color }}
                      />
                      {lang === "ja" ? l2.name_ja : l2.name_en}
                    </p>
                    <div className="category-entries">
                      {l3Nodes.map((l3) => {
                        const entry = lexiconMap.get(l3.id);
                        if (!entry) return null;
                        return (
                          <FlavorEntry
                            key={l3.id}
                            node={l3}
                            entry={entry}
                            lang={lang}
                          />
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </section>
          );
        })}
      </div>
    </div>
  );
};
