import { CENTER, RINGS } from "../../utils/constants";
import { flavors } from "../../data/flavors";
import type { FlavorNode } from "../../data/types";
import { getChildren, resolveColor } from "../../utils/flavorTree";

export interface SegmentLayout {
  node: FlavorNode;
  startAngle: number; // degrees
  endAngle: number;
  innerR: number;
  outerR: number;
  color: string;
}

/* ---------- Fisheye via weighted L3 spans ---------- */

const FISHEYE_EXPAND = 2.0;
const FISHEYE_SIGMA_RATIO = 0.08; // fraction of total L3 count

/**
 * Compute a weight for every L3 segment.
 * When focused, segments near the focus get more angular space.
 */
function computeL3Weights(
  l3Nodes: FlavorNode[],
  focusedFlavorId?: string | null,
): number[] {
  const n = l3Nodes.length;
  if (!focusedFlavorId) return new Array(n).fill(1);

  // Find the center L3 index of the focused area
  let focusIdx = l3Nodes.findIndex((node) => node.id === focusedFlavorId);

  if (focusIdx === -1) {
    // Focus is on L2 → find its L3 children
    const childIndices: number[] = [];
    for (let i = 0; i < n; i++) {
      if (l3Nodes[i].parent_id === focusedFlavorId) childIndices.push(i);
    }
    if (childIndices.length === 0) {
      // Focus is on L1 → find L3 descendants via its L2 children
      const l2Ids = getChildren(focusedFlavorId).map((c) => c.id);
      for (let i = 0; i < n; i++) {
        if (l2Ids.includes(l3Nodes[i].parent_id!)) childIndices.push(i);
      }
    }
    if (childIndices.length > 0) {
      focusIdx = childIndices[Math.floor(childIndices.length / 2)];
    }
  }

  if (focusIdx === -1) return new Array(n).fill(1);

  const sigma = n * FISHEYE_SIGMA_RATIO;
  return l3Nodes.map((_, i) => {
    // Circular distance (shortest path around the ring)
    const dist = Math.min(
      Math.abs(i - focusIdx),
      n - Math.abs(i - focusIdx),
    );
    return 1 + FISHEYE_EXPAND * Math.exp(-(dist * dist) / (2 * sigma * sigma));
  });
}

/**
 * Compute layout for all segments.
 * Base: each L3 gets equal angular width.
 * When `focusedFlavorId` is set, a Gaussian weight around the focus
 * expands nearby segments and compresses distant ones (no wrap bugs).
 */
export function computeLayout(focusedFlavorId?: string | null): SegmentLayout[] {
  const l1Nodes = flavors.filter((f) => f.level === 1);

  // Collect every L3 in wheel order
  const l3InOrder: FlavorNode[] = [];
  for (const l1 of l1Nodes) {
    for (const l2 of getChildren(l1.id)) {
      for (const l3 of getChildren(l2.id)) {
        l3InOrder.push(l3);
      }
    }
  }

  // Weighted spans for each L3
  const weights = computeL3Weights(l3InOrder, focusedFlavorId);
  const totalWeight = weights.reduce((a, b) => a + b, 0);
  const l3Spans = weights.map((w) => (w / totalWeight) * 360);

  // Build segments in render order: L1 (back) → L2 → L3 (front)
  const segments: SegmentLayout[] = [];
  let l3Idx = 0;
  let angle = -90; // start from top

  for (const l1 of l1Nodes) {
    const l1Start = angle;

    // Pre-compute L1 total span from its L3 descendants
    const l2Children = getChildren(l1.id);
    let l1DescCount = 0;
    for (const l2 of l2Children) l1DescCount += getChildren(l2.id).length;
    const l1Span = l3Spans
      .slice(l3Idx, l3Idx + l1DescCount)
      .reduce((a, b) => a + b, 0);

    segments.push({
      node: l1,
      startAngle: l1Start,
      endAngle: l1Start + l1Span,
      innerR: RINGS.L1.inner,
      outerR: RINGS.L1.outer,
      color: resolveColor(l1),
    });

    for (const l2 of l2Children) {
      const l2Start = angle;
      const l3Children = getChildren(l2.id);
      const l2Span = l3Spans
        .slice(l3Idx, l3Idx + l3Children.length)
        .reduce((a, b) => a + b, 0);

      segments.push({
        node: l2,
        startAngle: l2Start,
        endAngle: l2Start + l2Span,
        innerR: RINGS.L2.inner,
        outerR: RINGS.L2.outer,
        color: resolveColor(l2),
      });

      for (const l3 of l3Children) {
        const span = l3Spans[l3Idx];
        segments.push({
          node: l3,
          startAngle: angle,
          endAngle: angle + span,
          innerR: RINGS.L3.inner,
          outerR: RINGS.L3.outer,
          color: resolveColor(l3),
        });
        angle += span;
        l3Idx++;
      }
    }
  }

  return segments;
}

/* ---------- SVG geometry helpers ---------- */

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
  outerR: number,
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
  outerR: number,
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
  outerR: number,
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
  const largeArc = textEnd - textStart > 180 ? 1 : 0;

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
