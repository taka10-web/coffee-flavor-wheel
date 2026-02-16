import React, { useRef, useEffect, useState } from "react";
import { FlavorDetail } from "./FlavorDetail";
import { useFlavorStore } from "../../store/useFlavorStore";
import "./Detail.css";

export const BottomSheet: React.FC = () => {
  const activeDetailId = useFlavorStore((s) => s.activeDetailId);
  const setActiveDetailId = useFlavorStore((s) => s.setActiveDetailId);
  const sheetRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ startY: number; startTranslate: number } | null>(null);
  const [translateY, setTranslateY] = useState(0);
  const [isClosing, setIsClosing] = useState(false);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setActiveDetailId(null);
      setIsClosing(false);
      setTranslateY(0);
    }, 200);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest(".detail-content")) return; // don't intercept content scroll
    dragRef.current = {
      startY: e.touches[0].clientY,
      startTranslate: translateY,
    };
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!dragRef.current) return;
    const dy = e.touches[0].clientY - dragRef.current.startY;
    const newY = Math.max(0, dragRef.current.startTranslate + dy);
    setTranslateY(newY);
  };

  const handleTouchEnd = () => {
    if (!dragRef.current) return;
    if (translateY > 80) {
      handleClose();
    } else {
      setTranslateY(0);
    }
    dragRef.current = null;
  };

  // Reset translate when content changes
  useEffect(() => {
    setTranslateY(0);
  }, [activeDetailId]);

  if (!activeDetailId && !isClosing) return null;

  return (
    <div
      className={`bottom-sheet-backdrop ${isClosing ? "bottom-sheet-backdrop--closing" : ""}`}
      onClick={handleClose}
    >
      <div
        ref={sheetRef}
        className={`bottom-sheet ${isClosing ? "bottom-sheet--closing" : ""}`}
        style={{ transform: `translateY(${translateY}px)` }}
        onClick={(e) => e.stopPropagation()}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div className="bottom-sheet-handle" />
        {activeDetailId && (
          <FlavorDetail flavorId={activeDetailId} onClose={handleClose} />
        )}
      </div>
    </div>
  );
};
