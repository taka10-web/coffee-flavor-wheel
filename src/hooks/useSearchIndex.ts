import { useMemo, useCallback } from "react";
import { flavors } from "../data/flavors";
import type { FlavorNode } from "../data/types";
import { normalize } from "../utils/normalize";

interface SearchEntry {
  node: FlavorNode;
  tokens: string[]; // normalized tokens for matching
}

export function useSearchIndex() {
  const index = useMemo(() => {
    return flavors.map<SearchEntry>((node) => ({
      node,
      tokens: [
        normalize(node.name_ja),
        normalize(node.name_en),
        ...node.synonyms.map(normalize),
      ],
    }));
  }, []);

  const search = useCallback(
    (rawQuery: string): FlavorNode[] => {
      const q = normalize(rawQuery);
      if (!q) return [];

      type Scored = { node: FlavorNode; score: number };
      const results: Scored[] = [];

      for (const entry of index) {
        let bestScore = 0;

        for (const token of entry.tokens) {
          if (token === q) {
            bestScore = Math.max(bestScore, 100);
          } else if (token.startsWith(q)) {
            bestScore = Math.max(bestScore, 80);
          } else if (token.includes(q)) {
            bestScore = Math.max(bestScore, 60);
          }
        }

        // Synonyms get slightly lower score
        if (bestScore > 0) {
          const nameMatch =
            normalize(entry.node.name_ja) === q ||
            normalize(entry.node.name_en) === q;
          if (!nameMatch && bestScore === 100) {
            bestScore = 90; // synonym exact match
          }
          results.push({ node: entry.node, score: bestScore });
        }
      }

      results.sort((a, b) => b.score - a.score);
      return results.map((r) => r.node);
    },
    [index]
  );

  return search;
}
