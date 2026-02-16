import { create } from "zustand";
import { persist } from "zustand/middleware";

interface FlavorStore {
  selectedFlavorIds: string[];
  toggleSelection: (id: string) => void;
  removeSelection: (id: string) => void;

  focusedFlavorId: string | null;
  setFocusedFlavorId: (id: string | null) => void;

  activeDetailId: string | null;
  setActiveDetailId: (id: string | null) => void;

  query: string;
  setQuery: (q: string) => void;
  searchActive: boolean;
  setSearchActive: (active: boolean) => void;

  soundEnabled: boolean;
  toggleSound: () => void;

  lang: "ja" | "en";
  toggleLang: () => void;

  theme: "dark" | "light";
  toggleTheme: () => void;

  viewMode: "wheel" | "lexicon";
  setViewMode: (mode: "wheel" | "lexicon") => void;
}

const detectLang = (): "ja" | "en" => {
  if (typeof navigator === "undefined") return "ja";
  return navigator.language.startsWith("ja") ? "ja" : "en";
};

export const useFlavorStore = create<FlavorStore>()(
  persist(
    (set) => ({
      selectedFlavorIds: [],
      toggleSelection: (id) =>
        set((s) => ({
          selectedFlavorIds: s.selectedFlavorIds.includes(id)
            ? s.selectedFlavorIds.filter((x) => x !== id)
            : [...s.selectedFlavorIds, id],
        })),
      removeSelection: (id) =>
        set((s) => ({
          selectedFlavorIds: s.selectedFlavorIds.filter((x) => x !== id),
        })),

      focusedFlavorId: null,
      setFocusedFlavorId: (id) => set({ focusedFlavorId: id }),

      activeDetailId: null,
      setActiveDetailId: (id) => set({ activeDetailId: id }),

      query: "",
      setQuery: (q) => set({ query: q }),
      searchActive: false,
      setSearchActive: (active) => set({ searchActive: active }),

      soundEnabled: false,
      toggleSound: () => set((s) => ({ soundEnabled: !s.soundEnabled })),

      lang: detectLang(),
      toggleLang: () =>
        set((s) => ({ lang: s.lang === "ja" ? "en" : "ja" })),

      theme: "dark",
      toggleTheme: () =>
        set((s) => ({ theme: s.theme === "dark" ? "light" : "dark" })),

      viewMode: "wheel",
      setViewMode: (mode) => set({ viewMode: mode }),
    }),
    {
      name: "coffee-flavor-wheel",
      partialize: (state) => ({
        selectedFlavorIds: state.selectedFlavorIds,
        soundEnabled: state.soundEnabled,
        lang: state.lang,
        theme: state.theme,
      }),
    }
  )
);
