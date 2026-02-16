import React, { useMemo, useRef } from "react";
import { VIEW_SIZE, CENTER } from "../../utils/constants";
import { computeLayout } from "./geometry";
import { WheelSegment } from "./WheelSegment";
import { useFlavorStore } from "../../store/useFlavorStore";
import { isAncestor } from "../../utils/flavorTree";
import { useWheelInteraction } from "../../hooks/useWheelInteraction";

export const FlavorWheel: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const focusedFlavorId = useFlavorStore((s) => s.focusedFlavorId);
  const segments = useMemo(() => computeLayout(focusedFlavorId), [focusedFlavorId]);
  const selectedFlavorIds = useFlavorStore((s) => s.selectedFlavorIds);
  const lang = useFlavorStore((s) => s.lang);

  useWheelInteraction(svgRef);

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${VIEW_SIZE} ${VIEW_SIZE}`}
      className="flavor-wheel-svg"
      style={{ width: "100%", height: "auto" }}
    >
      <defs>
        {/* Radial bevel: darker near center, lighter at rim → convex ring look */}
        <radialGradient id="seg-bevel" cx={CENTER} cy={CENTER} r={295} gradientUnits="userSpaceOnUse">
          <stop offset="15%" stopColor="#000" stopOpacity="0.10" />
          <stop offset="45%" stopColor="#000" stopOpacity="0.0" />
          <stop offset="80%" stopColor="#fff" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0.14" />
        </radialGradient>
        {/* Top-down directional light */}
        <linearGradient id="seg-light" x1="0" y1="0" x2="0" y2={VIEW_SIZE} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.08" />
          <stop offset="50%" stopColor="#fff" stopOpacity="0.0" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.06" />
        </linearGradient>
      </defs>

      {/* Background circle */}
      <circle
        cx={CENTER}
        cy={CENTER}
        r={55}
        fill="var(--bg-primary)"
        stroke="var(--glass-border)"
        strokeWidth={1}
      />
      <text
        x={CENTER}
        y={CENTER}
        textAnchor="middle"
        dominantBaseline="central"
        fill="var(--text-secondary)"
        fontSize={10}
        fontWeight={600}
      >
        FLAVOR
      </text>

      {/* Render segments: L1 first, then L2, then L3 */}
      {segments.map((seg) => (
        <WheelSegment
          key={seg.node.id}
          segment={seg}
          isFocused={focusedFlavorId === seg.node.id}
          isSelected={selectedFlavorIds.includes(seg.node.id)}
          isAncestorOfFocused={
            focusedFlavorId !== null && isAncestor(seg.node.id, focusedFlavorId)
          }
          lang={lang}
        />
      ))}
    </svg>
  );
};
