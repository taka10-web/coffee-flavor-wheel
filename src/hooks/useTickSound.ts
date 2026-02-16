import { useRef, useCallback } from "react";
import { useFlavorStore } from "../store/useFlavorStore";
import { TICK_MIN_INTERVAL_MS } from "../utils/constants";

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    audioCtx = new AudioContext();
  }
  return audioCtx;
}

/** Resume AudioContext after user gesture (autoplay policy) */
export function resumeAudioContext() {
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume();
  }
}

export function useTickSound() {
  const lastTickRef = useRef(0);
  const soundEnabled = useFlavorStore((s) => s.soundEnabled);

  const playTick = useCallback(() => {
    if (!soundEnabled) return;

    const now = performance.now();
    if (now - lastTickRef.current < TICK_MIN_INTERVAL_MS) return;
    lastTickRef.current = now;

    try {
      const ctx = getAudioContext();
      if (ctx.state === "suspended") {
        ctx.resume();
        return;
      }

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(3200, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1800, ctx.currentTime + 0.02);

      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.04);
    } catch {
      // Audio not available
    }
  }, [soundEnabled]);

  return playTick;
}
