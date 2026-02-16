import { flavors, flavorMap } from "../data/flavors";
import type { FlavorNode } from "../data/types";

export function getNode(id: string): FlavorNode | undefined {
  return flavorMap.get(id);
}

export function getParent(node: FlavorNode): FlavorNode | null {
  if (!node.parent_id) return null;
  return flavorMap.get(node.parent_id) ?? null;
}

export function getChildren(id: string): FlavorNode[] {
  return flavors.filter((f) => f.parent_id === id);
}

export function getSiblings(node: FlavorNode): FlavorNode[] {
  if (!node.parent_id) return [];
  return flavors.filter(
    (f) => f.parent_id === node.parent_id && f.id !== node.id
  );
}

/** Returns path from L1 root down to node (inclusive) */
export function getPath(node: FlavorNode): FlavorNode[] {
  const path: FlavorNode[] = [node];
  let current = node;
  while (current.parent_id) {
    const parent = flavorMap.get(current.parent_id);
    if (!parent) break;
    path.unshift(parent);
    current = parent;
  }
  return path;
}

/** Get the L1 ancestor of any node */
export function getL1Ancestor(node: FlavorNode): FlavorNode {
  let current = node;
  while (current.parent_id) {
    const parent = flavorMap.get(current.parent_id);
    if (!parent) break;
    current = parent;
  }
  return current;
}

/** Resolve color: use own color, or inherit from nearest ancestor with color */
export function resolveColor(node: FlavorNode): string {
  let current: FlavorNode | undefined = node;
  while (current) {
    if (current.color) return current.color;
    current = current.parent_id ? flavorMap.get(current.parent_id) : undefined;
  }
  return "#888";
}

/** Count all L3 descendants under a given node */
export function countL3Descendants(id: string): number {
  const node = flavorMap.get(id);
  if (!node) return 0;
  if (node.level === 3) return 1;

  let count = 0;
  for (const f of flavors) {
    if (f.level === 3) {
      // Check if this L3 is a descendant
      let current: FlavorNode | undefined = f;
      while (current) {
        if (current.id === id) {
          count++;
          break;
        }
        current = current.parent_id
          ? flavorMap.get(current.parent_id)
          : undefined;
      }
    }
  }
  return count;
}

/** Check if `ancestorId` is an ancestor of `nodeId` */
export function isAncestor(ancestorId: string, nodeId: string): boolean {
  let current = flavorMap.get(nodeId);
  while (current?.parent_id) {
    if (current.parent_id === ancestorId) return true;
    current = flavorMap.get(current.parent_id);
  }
  return false;
}

/** Get all L1 nodes */
export function getL1Nodes(): FlavorNode[] {
  return flavors.filter((f) => f.level === 1);
}

/** Get all L2 nodes */
export function getL2Nodes(): FlavorNode[] {
  return flavors.filter((f) => f.level === 2);
}

/** Get all L3 nodes */
export function getL3Nodes(): FlavorNode[] {
  return flavors.filter((f) => f.level === 3);
}
