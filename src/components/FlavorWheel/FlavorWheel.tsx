import React, { useMemo, useRef } from "react";
import { VIEW_SIZE, CENTER } from "../../utils/constants";
import { computeLayout } from "./geometry";
import { WheelSegment } from "./WheelSegment";
import { useFlavorStore } from "../../store/useFlavorStore";
import { isAncestor } from "../../utils/flavorTree";
import { useWheelInteraction } from "../../hooks/useWheelInteraction";

export const FlavorWheel: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const segments = useMemo(() => computeLayout(), []);

  const focusedFlavorId = useFlavorStore((s) => s.focusedFlavorId);
  const selectedFlavorIds = useFlavorStore((s) => s.selectedFlavorIds);
  const lang = useFlavorStore((s) => s.lang);

  useWheelInteraction(svgRef);

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${VIEW_SIZE} ${VIEW_SIZE}`}
      className="flavor-wheel-svg"
      style={{ width: "100%", maxWidth: 500, height: "auto" }}
    >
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
