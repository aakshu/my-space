"use client";

import { useEffect, useCallback } from "react";
import { playClick, playToggle, playNavigate } from "@/lib/sounds";

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const handleClick = useCallback((event: MouseEvent) => {
    const target = event.target as HTMLElement;

    // Check if clicked element is a button or link
    const button = target.closest("button");
    const link = target.closest("a");

    if (button) {
      // Check if it's the theme toggle
      if (button.querySelector('[class*="sun"]') || button.querySelector('[class*="moon"]')) {
        playToggle();
      } else {
        playClick();
      }
    } else if (link) {
      playNavigate();
    }
  }, []);

  useEffect(() => {
    // Add click listener to document
    document.addEventListener("click", handleClick);

    return () => {
      document.removeEventListener("click", handleClick);
    };
  }, [handleClick]);

  return <>{children}</>;
}
