import React, { useId } from "react";
import type { SegmentLayout } from "./geometry";
import { describeArc, centroid, describeTextArc } from "./geometry";
import { FOCUS_SCALE, VIEW_SIZE } from "../../utils/constants";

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

  // Radial text rotation for L3 (read outward from center, flip bottom-half)
  const midAngle = (startAngle + endAngle) / 2;
  const midRad = (midAngle * Math.PI) / 180;

  // L3 hover: push outward along radial direction
  const isFocusedL3 = isFocused && node.level === 3;
  const pushDist = isFocusedL3 ? 12 : 0;
  const tx = pushDist * Math.cos(midRad);
  const ty = pushDist * Math.sin(midRad);

  // Scale transform for focus
  const scale = isFocused ? FOCUS_SCALE : 1;
  const originX = (c.x / VIEW_SIZE) * 100;
  const originY = (c.y / VIEW_SIZE) * 100;

  // Text layout
  const showText = node.level <= 2 || span > 3;
  const useTextPath = node.level <= 2 && span > 8;
  const isRadial = node.level === 3;

  const normMid = ((midAngle % 360) + 360) % 360;
  const flipRadial = normMid > 90 && normMid < 270;
  const textRotation = flipRadial ? midAngle + 180 : midAngle;

  // Truncate long L3 labels (radial space ≈ 70 SVG units)
  const maxLen = node.level === 3 ? 8 : Infinity;
  const displayLabel =
    label.length > maxLen ? label.slice(0, maxLen - 1) + "\u2026" : label;

  // Font size based on level
  const fontSize = node.level === 1 ? 11 : node.level === 2 ? 8.5 : 6.5;

  return (
    <g
      data-flavor-id={node.id}
      style={{
        transformBox: "view-box",
        transformOrigin: `${originX}% ${originY}%`,
        transform: pushDist
          ? `translate(${tx}px, ${ty}px) scale(${scale})`
          : `scale(${scale})`,
        transition: isFocused
          ? "transform 180ms ease-out"
          : "transform 140ms ease-in",
        cursor: "pointer",
      }}
      role="button"
      aria-label={label}
      tabIndex={0}
    >
      {/* Main arc – paint stroke behind fill for embossed look */}
      <path
        id={pathId}
        d={d}
        fill={color}
        fillOpacity={fillOpacity}
        stroke="rgba(0,0,0,0.35)"
        strokeWidth={1.8}
        style={{ paintOrder: "stroke" }}
      />

      {/* Radial bevel gradient overlay (convex depth) */}
      <path d={d} fill="url(#seg-bevel)" pointerEvents="none" />

      {/* Top-down directional light */}
      <path d={d} fill="url(#seg-light)" pointerEvents="none" />

      {/* Inner edge highlight */}
      <path
        d={d}
        fill="none"
        stroke="rgba(255,255,255,0.1)"
        strokeWidth={0.4}
        pointerEvents="none"
      />

      {/* Selected highlight */}
      {isSelected && (
        <path
          d={d}
          fill="rgba(255,255,255,0.15)"
          pointerEvents="none"
        />
      )}

      {/* Focus glow */}
      {isFocused && (
        <path
          d={d}
          fill="rgba(255,255,255,0.1)"
          stroke="rgba(255,255,255,0.35)"
          strokeWidth={1.2}
          pointerEvents="none"
        />
      )}

      {/* Label */}
      {showText && (isRadial ? (
        <text
          x={c.x}
          y={c.y}
          fill="white"
          fontSize={fontSize}
          fontWeight={500}
          textAnchor="middle"
          dominantBaseline="central"
          transform={`rotate(${textRotation}, ${c.x}, ${c.y})`}
          style={{
            textShadow: "0 1px 3px rgba(0,0,0,0.6)",
            pointerEvents: "none",
          }}
        >
          {displayLabel}
        </text>
      ) : useTextPath ? (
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
              {displayLabel}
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
          {displayLabel}
        </text>
      ))}
    </g>
  );
};

export const WheelSegment = React.memo(WheelSegmentInner, (prev, next) => {
  return (
    prev.isFocused === next.isFocused &&
    prev.isSelected === next.isSelected &&
    prev.isAncestorOfFocused === next.isAncestorOfFocused &&
    prev.lang === next.lang &&
    prev.segment.node.id === next.segment.node.id &&
    prev.segment.startAngle === next.segment.startAngle &&
    prev.segment.endAngle === next.segment.endAngle
  );
});
