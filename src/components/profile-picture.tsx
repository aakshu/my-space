"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { playSuccess } from "@/lib/sounds";

export function ProfilePicture() {
  const [isRevealed, setIsRevealed] = useState(false);
  const isTouchRef = useRef(false);

  // Reset touch state if needed (optional but good practice)
  useEffect(() => {
    const handleTouch = () => {
      isTouchRef.current = true;
    };
    window.addEventListener('touchstart', handleTouch, { passive: true, once: true });
    return () => window.removeEventListener('touchstart', handleTouch);
  }, []);

  const handleMouseEnter = () => {
    if (isTouchRef.current) return;
    setIsRevealed(true);
    playSuccess();
  };

  const handleMouseLeave = () => {
    if (isTouchRef.current) return;
    setIsRevealed(false);
  };

  const handleClick = () => {
    if (isTouchRef.current) {
      const nextState = !isRevealed;
      setIsRevealed(nextState);
      if (nextState) {
        playSuccess();
      }
    }
  };

  return (
    <div
      className="relative group cursor-pointer"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
    >
      {/* Pixel border frame */}
      <div className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 border-4 border-primary shadow-[6px_6px_0_0_var(--foreground)]">
        {/* Pixelated version (default) */}
        <Image
          src="/images/aakshu-pixel.png"
          alt="Aakshu - Pixel Art"
          fill
          sizes="(max-width: 640px) 128px, (max-width: 768px) 160px, 192px"
          className={`object-cover transition-opacity duration-300 ${
            isRevealed ? "opacity-0" : "opacity-100"
          }`}
          priority
        />

        {/* Normal version (revealed on hover) */}
        <Image
          src="/images/aakshu.jpg"
          alt="Aakshu"
          fill
          sizes="(max-width: 640px) 128px, (max-width: 768px) 160px, 192px"
          className={`object-cover transition-opacity duration-300 ${
            isRevealed ? "opacity-100" : "opacity-0"
          }`}
          priority
        />

        {/* Scanline overlay for retro effect */}
        <div className="absolute inset-0 pointer-events-none bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,0,0,0.1)_2px,rgba(0,0,0,0.1)_4px)] opacity-50" />
      </div>
    </div>
  );
}
