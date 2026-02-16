import { useEffect, useRef, useCallback } from "react";
import { useFlavorStore } from "../store/useFlavorStore";
import { useTickSound, resumeAudioContext } from "./useTickSound";
import { TAP_MAX_DISTANCE, TAP_MAX_DURATION } from "../utils/constants";

function getFlavorIdFromPoint(x: number, y: number): string | null {
  const el = document.elementFromPoint(x, y);
  if (!el) return null;
  const g = (el as Element).closest?.("[data-flavor-id]");
  return g?.getAttribute("data-flavor-id") ?? null;
}

export function useWheelInteraction(svgRef: React.RefObject<SVGSVGElement | null>) {
  const setFocused = useFlavorStore((s) => s.setFocusedFlavorId);
  const toggleSelection = useFlavorStore((s) => s.toggleSelection);
  const setActiveDetailId = useFlavorStore((s) => s.setActiveDetailId);

  const playTick = useTickSound();
  const focusedRef = useRef<string | null>(null);
  const touchStartRef = useRef<{
    x: number;
    y: number;
    time: number;
    flavorId: string | null;
  } | null>(null);

  const handleFocusChange = useCallback(
    (id: string | null) => {
      if (id !== focusedRef.current) {
        focusedRef.current = id;
        setFocused(id);
        if (id) playTick();
      }
    },
    [setFocused, playTick]
  );

  const handleSelect = useCallback(
    (id: string) => {
      toggleSelection(id);
      setActiveDetailId(id);
    },
    [toggleSelection, setActiveDetailId]
  );

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    // --- PC: pointer events ---
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return; // handled separately
      const id = getFlavorIdFromPoint(e.clientX, e.clientY);
      handleFocusChange(id);
    };

    const onPointerLeave = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      handleFocusChange(null);
    };

    const onClick = (e: MouseEvent) => {
      // Ignore if from touch
      if ((e as any).__fromTouch) return;
      const id = getFlavorIdFromPoint(e.clientX, e.clientY);
      if (id) {
        resumeAudioContext();
        handleSelect(id);
      }
    };

    // --- Mobile: touch events ---
    const onTouchStart = (e: TouchEvent) => {
      resumeAudioContext();
      const touch = e.touches[0];
      const id = getFlavorIdFromPoint(touch.clientX, touch.clientY);
      touchStartRef.current = {
        x: touch.clientX,
        y: touch.clientY,
        time: performance.now(),
        flavorId: id,
      };
      handleFocusChange(id);
    };

    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault(); // prevent scroll — must be non-passive
      const touch = e.touches[0];
      const id = getFlavorIdFromPoint(touch.clientX, touch.clientY);
      handleFocusChange(id);
    };

    const onTouchEnd = (e: TouchEvent) => {
      const start = touchStartRef.current;
      if (start) {
        const touch = e.changedTouches[0];
        const dx = touch.clientX - start.x;
        const dy = touch.clientY - start.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const elapsed = performance.now() - start.time;

        // Tap detection
        if (dist < TAP_MAX_DISTANCE && elapsed < TAP_MAX_DURATION && start.flavorId) {
          handleSelect(start.flavorId);
        }
      }

      touchStartRef.current = null;
      handleFocusChange(null);
    };

    svg.addEventListener("pointermove", onPointerMove);
    svg.addEventListener("pointerleave", onPointerLeave);
    svg.addEventListener("click", onClick);
    svg.addEventListener("touchstart", onTouchStart, { passive: true });
    svg.addEventListener("touchmove", onTouchMove, { passive: false });
    svg.addEventListener("touchend", onTouchEnd, { passive: true });

    return () => {
      svg.removeEventListener("pointermove", onPointerMove);
      svg.removeEventListener("pointerleave", onPointerLeave);
      svg.removeEventListener("click", onClick);
      svg.removeEventListener("touchstart", onTouchStart);
      svg.removeEventListener("touchmove", onTouchMove);
      svg.removeEventListener("touchend", onTouchEnd);
    };
  }, [svgRef, handleFocusChange, handleSelect]);
}
