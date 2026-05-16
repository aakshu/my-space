"use client";

import { useEffect, useState, useCallback } from "react";
import { playKonamiSuccess } from "@/lib/sounds";

// Konami Code: ↑ ↑ ↓ ↓ ← → ← → B A
const KONAMI_CODE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "KeyB",
  "KeyA",
];

export function useKonamiCode(callback?: () => void) {
  const [isActivated, setIsActivated] = useState(false);
  const [inputSequence, setInputSequence] = useState<string[]>([]);

  const resetSequence = useCallback(() => {
    setInputSequence([]);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const newSequence = [...inputSequence, event.code];

      // Check if the current sequence matches the start of Konami code
      const isValidSequence = KONAMI_CODE.slice(0, newSequence.length).every(
        (key, index) => key === newSequence[index]
      );

      if (!isValidSequence) {
        // Reset if wrong key
        setInputSequence([]);
        return;
      }

      setInputSequence(newSequence);

      // Check if complete
      if (newSequence.length === KONAMI_CODE.length) {
        setIsActivated(true);
        playKonamiSuccess();
        callback?.();
        // Reset after activation
        setTimeout(() => {
          setInputSequence([]);
        }, 1000);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [inputSequence, callback]);

  return { isActivated, resetSequence, progress: inputSequence.length };
}
