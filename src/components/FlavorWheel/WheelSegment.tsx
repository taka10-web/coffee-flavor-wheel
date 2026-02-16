import React, { useId } from "react";
import type { SegmentLayout } from "./geometry";
import { describeArc, centroid, describeTextArc } from "./geometry";
import { FOCUS_SCALE } from "../../utils/constants";

interface WheelSegmentProps {
  segment: SegmentLayout;
  isFocused: boolean;
  isSelected: boolean;
  isAncestorOfFocused: boolean;
  lang: "ja" | "en";
}

const WheelSegmentInner: React.FC<WheelSegmentProps> = ({
  segment,
  isFocused,
  isSelected,
  isAncestorOfFocused,
  lang,
}) => {
  const pathId = useId();
  const textPathId = useId();
  const { node, startAngle, endAngle, innerR, outerR, color } = segment;
  const d = describeArc(startAngle, endAngle, innerR, outerR);
  const c = centroid(startAngle, endAngle, innerR, outerR);
  const span = endAngle - startAngle;

  const label = lang === "ja" ? node.name_ja : node.name_en;

  // Determine opacity
  let fillOpacity = node.level === 1 ? 0.85 : node.level === 2 ? 0.7 : 0.55;
  if (isAncestorOfFocused) fillOpacity = Math.min(fillOpacity + 0.1, 0.95);

  // Scale transform for focus
  const scale = isFocused ? FOCUS_SCALE : 1;
  const transform = `translate(${c.x}, ${c.y}) scale(${scale}) translate(${-c.x}, ${-c.y})`;

  // Show text? L3 only if span is wide enough
  const showText = node.level <= 2 || span > 4;
  const useTextPath = node.level <= 2 && span > 8;

  // Font size based on level
  const fontSize = node.level === 1 ? 11 : node.level === 2 ? 8.5 : 7;

  return (
    <g
      data-flavor-id={node.id}
      style={{
        transition: isFocused
          ? "transform 180ms ease-out"
          : "transform 140ms ease-in",
        transform,
        cursor: "pointer",
      }}
      role="button"
      aria-label={label}
      tabIndex={0}
    >
      {/* Main arc */}
      <path
        id={pathId}
        d={d}
        fill={color}
        fillOpacity={fillOpacity}
        stroke="rgba(0,0,0,0.3)"
        strokeWidth={0.5}
      />

      {/* Selected ring */}
      {isSelected && (
        <path
          d={d}
          fill="none"
          stroke="var(--select-ring)"
          strokeWidth={2.5}
          style={{ filter: "drop-shadow(0 0 4px var(--select-glow))" }}
        />
      )}

      {/* Focus glow */}
      {isFocused && (
        <path
          d={d}
          fill="rgba(255,255,255,0.08)"
          stroke="rgba(255,255,255,0.3)"
          strokeWidth={1}
        />
      )}

      {/* Label */}
      {showText && (
        <>
          {useTextPath ? (
            <>
              <defs>
                <path
                  id={textPathId}
                  d={describeTextArc(startAngle, endAngle, innerR, outerR)}
                  fill="none"
                />
              </defs>
              <text
                fill="white"
                fontSize={fontSize}
                fontWeight={node.level === 1 ? 600 : 500}
                style={{
                  textShadow: "0 1px 3px rgba(0,0,0,0.6)",
                  pointerEvents: "none",
                }}
              >
                <textPath
                  href={`#${textPathId}`}
                  startOffset="50%"
                  textAnchor="middle"
                  dominantBaseline="central"
                >
                  {label}
                </textPath>
              </text>
            </>
          ) : (
            <text
              x={c.x}
              y={c.y}
              fill="white"
              fontSize={fontSize}
              fontWeight={node.level === 1 ? 600 : 500}
              textAnchor="middle"
              dominantBaseline="central"
              style={{
                textShadow: "0 1px 3px rgba(0,0,0,0.6)",
                pointerEvents: "none",
              }}
            >
              {label}
            </text>
          )}
        </>
      )}
    </g>
  );
};

export const WheelSegment = React.memo(WheelSegmentInner, (prev, next) => {
  return (
    prev.isFocused === next.isFocused &&
    prev.isSelected === next.isSelected &&
    prev.isAncestorOfFocused === next.isAncestorOfFocused &&
    prev.lang === next.lang &&
    prev.segment.node.id === next.segment.node.id
  );
});
