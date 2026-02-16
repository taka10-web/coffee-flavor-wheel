import { CENTER, RINGS } from "../../utils/constants";
import { flavors } from "../../data/flavors";
import type { FlavorNode } from "../../data/types";
import { countL3Descendants, getChildren, resolveColor } from "../../utils/flavorTree";

export interface SegmentLayout {
  node: FlavorNode;
  startAngle: number; // degrees
  endAngle: number;
  innerR: number;
  outerR: number;
  color: string;
}

/**
 * Compute layout for all segments.
 * Angles are proportional to L3 descendant count so L3 segments are uniform width.
 */
export function computeLayout(): SegmentLayout[] {
  const l1Nodes = flavors.filter((f) => f.level === 1);
  const totalL3 = flavors.filter((f) => f.level === 3).length;

  const segments: SegmentLayout[] = [];
  let currentAngle = -90; // start from top

  for (const l1 of l1Nodes) {
    const l1L3Count = countL3Descendants(l1.id);
    const l1Span = (l1L3Count / totalL3) * 360;
    const l1Start = currentAngle;
    const l1End = currentAngle + l1Span;

    segments.push({
      node: l1,
      startAngle: l1Start,
      endAngle: l1End,
      innerR: RINGS.L1.inner,
      outerR: RINGS.L1.outer,
      color: resolveColor(l1),
    });

    // L2 children
    const l2Children = getChildren(l1.id);
    let l2Angle = l1Start;

    for (const l2 of l2Children) {
      const l2L3Count = countL3Descendants(l2.id);
      const l2Span = (l2L3Count / totalL3) * 360;
      const l2Start = l2Angle;
      const l2End = l2Angle + l2Span;

      segments.push({
        node: l2,
        startAngle: l2Start,
        endAngle: l2End,
        innerR: RINGS.L2.inner,
        outerR: RINGS.L2.outer,
        color: resolveColor(l2),
      });

      // L3 children
      const l3Children = getChildren(l2.id);
      const l3Span = l2Span / l3Children.length;
      let l3Angle = l2Start;

      for (const l3 of l3Children) {
        segments.push({
          node: l3,
          startAngle: l3Angle,
          endAngle: l3Angle + l3Span,
          innerR: RINGS.L3.inner,
          outerR: RINGS.L3.outer,
          color: resolveColor(l3),
        });
        l3Angle += l3Span;
      }

      l2Angle += l2Span;
    }

    currentAngle += l1Span;
  }

  return segments;
}

/** Convert polar to cartesian */
function polarToXY(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

/** SVG arc path for a ring segment */
export function describeArc(
  startAngle: number,
  endAngle: number,
  innerR: number,
  outerR: number
): string {
  const cx = CENTER;
  const cy = CENTER;

  // Clamp very small arcs
  const span = endAngle - startAngle;
  if (span <= 0) return "";

  const largeArc = span > 180 ? 1 : 0;

  const outerStart = polarToXY(cx, cy, outerR, startAngle);
  const outerEnd = polarToXY(cx, cy, outerR, endAngle);
  const innerStart = polarToXY(cx, cy, innerR, startAngle);
  const innerEnd = polarToXY(cx, cy, innerR, endAngle);

  return [
    `M ${outerStart.x} ${outerStart.y}`,
    `A ${outerR} ${outerR} 0 ${largeArc} 1 ${outerEnd.x} ${outerEnd.y}`,
    `L ${innerEnd.x} ${innerEnd.y}`,
    `A ${innerR} ${innerR} 0 ${largeArc} 0 ${innerStart.x} ${innerStart.y}`,
    "Z",
  ].join(" ");
}

/** Centroid of a ring segment (midpoint of arc, midpoint of radii) */
export function centroid(
  startAngle: number,
  endAngle: number,
  innerR: number,
  outerR: number
): { x: number; y: number } {
  const midAngle = (startAngle + endAngle) / 2;
  const midR = (innerR + outerR) / 2;
  return polarToXY(CENTER, CENTER, midR, midAngle);
}

/** Compute text arc path for textPath (along the middle radius) */
export function describeTextArc(
  startAngle: number,
  endAngle: number,
  innerR: number,
  outerR: number
): string {
  const cx = CENTER;
  const cy = CENTER;
  const midR = (innerR + outerR) / 2;
  const midAngle = (startAngle + endAngle) / 2;

  // For text, we want the arc to go from a bit before midpoint to a bit after
  // Use a portion of the segment arc
  const span = endAngle - startAngle;
  const textStart = midAngle - span * 0.4;
  const textEnd = midAngle + span * 0.4;

  const start = polarToXY(cx, cy, midR, textStart);
  const end = polarToXY(cx, cy, midR, textEnd);
  const largeArc = (textEnd - textStart) > 180 ? 1 : 0;

  // If text would be upside down (bottom half), reverse the arc
  const normalizedMid = ((midAngle % 360) + 360) % 360;
  if (normalizedMid > 90 && normalizedMid < 270) {
    // Reverse direction
    return [
      `M ${end.x} ${end.y}`,
      `A ${midR} ${midR} 0 ${largeArc} 0 ${start.x} ${start.y}`,
    ].join(" ");
  }

  return [
    `M ${start.x} ${start.y}`,
    `A ${midR} ${midR} 0 ${largeArc} 1 ${end.x} ${end.y}`,
  ].join(" ");
}
