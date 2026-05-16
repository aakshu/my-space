"use client";

import { useState, useEffect } from "react";
import { useKonamiCode } from "@/hooks/use-konami-code";

export function KonamiEasterEgg() {
  const [showMessage, setShowMessage] = useState(false);
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; color: string }>>([]);

  const { isActivated } = useKonamiCode(() => {
    setShowMessage(true);

    // Create pixel particles
    const colors = ["#e4003a", "#0077c0", "#ffa500", "#39ff14", "#b366ff"];
    const newParticles = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));
    setParticles(newParticles);

    // Hide after animation
    setTimeout(() => {
      setShowMessage(false);
      setParticles([]);
    }, 4000);
  });

  // Don't render anything on server
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <>
      {/* Particle explosion */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="fixed pointer-events-none z-[100] w-3 h-3 animate-ping"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            backgroundColor: particle.color,
            animation: `particle-fly 2s ease-out forwards`,
            animationDelay: `${Math.random() * 0.3}s`,
          }}
        />
      ))}

      {/* Success message */}
      {showMessage && (
        <div className="fixed inset-0 z-[99] flex items-center justify-center pointer-events-none">
          <div className="text-center animate-bounce">
            <p className="text-4xl md:text-6xl font-heading text-primary mb-4 drop-shadow-[0_0_20px_var(--primary)]">
              +30 LIVES!
            </p>
            <p className="text-lg md:text-xl text-accent">
              KONAMI CODE ACTIVATED
            </p>
          </div>
        </div>
      )}

      {/* Inject particle animation keyframes */}
      <style jsx global>{`
        @keyframes particle-fly {
          0% {
            transform: scale(1) translate(0, 0);
            opacity: 1;
          }
          100% {
            transform: scale(0) translate(
              ${Math.random() > 0.5 ? "" : "-"}${Math.random() * 200}px,
              ${Math.random() > 0.5 ? "" : "-"}${Math.random() * 200}px
            );
            opacity: 0;
          }
        }
      `}</style>
    </>
  );
}
