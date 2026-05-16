"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { playBeep, playSuccess, playError } from "@/lib/sounds";

interface GameObject {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface Obstacle extends GameObject {
  type: "bug" | "error" | "crash";
}

const GAME_CONFIG = {
  gravity: 0.6,
  jumpForce: -12,
  gameSpeed: 5,
  speedIncrement: 0.001,
  groundHeight: 40,
  playerSize: 40,
  obstacleWidth: 30,
  obstacleHeight: 40,
  spawnInterval: 1500,
};

export function DinoGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameLoopRef = useRef<number | null>(null);
  const lastObstacleTimeRef = useRef<number>(0);

  const [gameState, setGameState] = useState<"idle" | "playing" | "gameover">("idle");
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  // Game state refs (for use in game loop)
  const playerRef = useRef<GameObject & { velocityY: number; isJumping: boolean }>({
    x: 50,
    y: 0,
    width: GAME_CONFIG.playerSize,
    height: GAME_CONFIG.playerSize,
    velocityY: 0,
    isJumping: false,
  });
  const obstaclesRef = useRef<Obstacle[]>([]);
  const gameSpeedRef = useRef(GAME_CONFIG.gameSpeed);
  const scoreRef = useRef(0);
  const playerImageRef = useRef<HTMLImageElement | null>(null);

  // Load player image
  useEffect(() => {
    const img = new Image();
    img.src = "/images/aakshu-pixel.png";
    img.onload = () => {
      playerImageRef.current = img;
    };
  }, []);

  // Load high score from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("dinoHighScore");
    if (saved) setHighScore(parseInt(saved, 10));
  }, []);

  const jump = useCallback(() => {
    const player = playerRef.current;
    if (!player.isJumping && gameState === "playing") {
      player.velocityY = GAME_CONFIG.jumpForce;
      player.isJumping = true;
      playBeep(200, 0.1, 0.2);
    }
  }, [gameState]);

  const startGame = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Reset game state
    const groundY = canvas.height - GAME_CONFIG.groundHeight - GAME_CONFIG.playerSize;
    playerRef.current = {
      x: 50,
      y: groundY,
      width: GAME_CONFIG.playerSize,
      height: GAME_CONFIG.playerSize,
      velocityY: 0,
      isJumping: false,
    };
    obstaclesRef.current = [];
    gameSpeedRef.current = GAME_CONFIG.gameSpeed;
    scoreRef.current = 0;
    lastObstacleTimeRef.current = Date.now();

    setScore(0);
    setGameState("playing");
    playSuccess();
  }, []);

  const gameOver = useCallback(() => {
    setGameState("gameover");
    playError();

    const finalScore = scoreRef.current;
    if (finalScore > highScore) {
      setHighScore(finalScore);
      localStorage.setItem("dinoHighScore", finalScore.toString());
    }

    if (gameLoopRef.current) {
      cancelAnimationFrame(gameLoopRef.current);
      gameLoopRef.current = null;
    }
  }, [highScore]);

  // Game loop
  useEffect(() => {
    if (gameState !== "playing") return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const groundY = canvas.height - GAME_CONFIG.groundHeight;

    const gameLoop = () => {
      const player = playerRef.current;
      const obstacles = obstaclesRef.current;

      // Clear canvas
      ctx.fillStyle = getComputedStyle(document.documentElement)
        .getPropertyValue("--background")
        .trim() || "#0f0f0f";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw ground
      ctx.fillStyle = getComputedStyle(document.documentElement)
        .getPropertyValue("--border")
        .trim() || "#4a4a4a";
      ctx.fillRect(0, groundY, canvas.width, GAME_CONFIG.groundHeight);

      // Draw pixel grid on ground
      ctx.fillStyle = getComputedStyle(document.documentElement)
        .getPropertyValue("--muted")
        .trim() || "#2a2a2a";
      for (let i = 0; i < canvas.width; i += 20) {
        ctx.fillRect(i, groundY, 1, GAME_CONFIG.groundHeight);
      }

      // Update player physics
      player.velocityY += GAME_CONFIG.gravity;
      player.y += player.velocityY;

      // Ground collision
      const maxY = groundY - player.height;
      if (player.y >= maxY) {
        player.y = maxY;
        player.velocityY = 0;
        player.isJumping = false;
      }

      // Draw player
      if (playerImageRef.current) {
        ctx.drawImage(
          playerImageRef.current,
          player.x,
          player.y,
          player.width,
          player.height
        );
      } else {
        // Fallback rectangle
        ctx.fillStyle = getComputedStyle(document.documentElement)
          .getPropertyValue("--primary")
          .trim() || "#e4003a";
        ctx.fillRect(player.x, player.y, player.width, player.height);
      }

      // Spawn obstacles
      const now = Date.now();
      const spawnDelay = Math.max(800, GAME_CONFIG.spawnInterval - scoreRef.current * 2);
      if (now - lastObstacleTimeRef.current > spawnDelay) {
        const types: Obstacle["type"][] = ["bug", "error", "crash"];
        obstacles.push({
          x: canvas.width,
          y: groundY - GAME_CONFIG.obstacleHeight,
          width: GAME_CONFIG.obstacleWidth,
          height: GAME_CONFIG.obstacleHeight,
          type: types[Math.floor(Math.random() * types.length)],
        });
        lastObstacleTimeRef.current = now;
      }

      // Update and draw obstacles
      const primaryColor = getComputedStyle(document.documentElement)
        .getPropertyValue("--primary")
        .trim() || "#e4003a";
      const accentColor = getComputedStyle(document.documentElement)
        .getPropertyValue("--accent")
        .trim() || "#ffa500";
      const secondaryColor = getComputedStyle(document.documentElement)
        .getPropertyValue("--secondary")
        .trim() || "#0077c0";

      for (let i = obstacles.length - 1; i >= 0; i--) {
        const obs = obstacles[i];
        obs.x -= gameSpeedRef.current;

        // Draw obstacle based on type
        if (obs.type === "bug") {
          ctx.fillStyle = primaryColor;
          // Bug shape (simple)
          ctx.fillRect(obs.x, obs.y, obs.width, obs.height);
          ctx.fillStyle = "#000";
          ctx.fillRect(obs.x + 5, obs.y + 8, 6, 6);
          ctx.fillRect(obs.x + 19, obs.y + 8, 6, 6);
        } else if (obs.type === "error") {
          ctx.fillStyle = accentColor;
          // Error triangle
          ctx.beginPath();
          ctx.moveTo(obs.x + obs.width / 2, obs.y);
          ctx.lineTo(obs.x + obs.width, obs.y + obs.height);
          ctx.lineTo(obs.x, obs.y + obs.height);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = "#000";
          ctx.font = "bold 16px monospace";
          ctx.fillText("!", obs.x + 11, obs.y + 32);
        } else {
          ctx.fillStyle = secondaryColor;
          // Crash block
          ctx.fillRect(obs.x, obs.y, obs.width, obs.height);
          ctx.strokeStyle = "#000";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(obs.x + 5, obs.y + 5);
          ctx.lineTo(obs.x + obs.width - 5, obs.y + obs.height - 5);
          ctx.moveTo(obs.x + obs.width - 5, obs.y + 5);
          ctx.lineTo(obs.x + 5, obs.y + obs.height - 5);
          ctx.stroke();
        }

        // Collision detection
        if (
          player.x < obs.x + obs.width - 10 &&
          player.x + player.width > obs.x + 10 &&
          player.y < obs.y + obs.height - 5 &&
          player.y + player.height > obs.y + 5
        ) {
          gameOver();
          return;
        }

        // Remove off-screen obstacles and increment score
        if (obs.x + obs.width < 0) {
          obstacles.splice(i, 1);
          scoreRef.current += 10;
          setScore(scoreRef.current);

          // Play coin sound every 50 points
          if (scoreRef.current % 50 === 0) {
            playBeep(880, 0.05, 0.15);
          }
        }
      }

      // Increase speed over time
      gameSpeedRef.current += GAME_CONFIG.speedIncrement;

      // Draw score
      ctx.fillStyle = getComputedStyle(document.documentElement)
        .getPropertyValue("--foreground")
        .trim() || "#fcfcfc";
      ctx.font = "bold 16px 'Space Mono', monospace";
      ctx.fillText(`SCORE: ${scoreRef.current}`, 10, 25);

      gameLoopRef.current = requestAnimationFrame(gameLoop);
    };

    gameLoopRef.current = requestAnimationFrame(gameLoop);

    return () => {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    };
  }, [gameState, gameOver]);

  // Input handlers
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.code === "ArrowUp") {
        e.preventDefault();
        if (gameState === "idle" || gameState === "gameover") {
          startGame();
        } else {
          jump();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [gameState, jump, startGame]);

  const handleCanvasClick = () => {
    if (gameState === "idle" || gameState === "gameover") {
      startGame();
    } else {
      jump();
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div 
        className="relative border-4 border-border shadow-[6px_6px_0_0_var(--foreground)] cursor-pointer"
        onClick={handleCanvasClick}
      >
        <canvas
          ref={canvasRef}
          width={600}
          height={200}
          className="w-full h-auto bg-background"
        />

        {/* Overlay for idle/gameover states */}
        {gameState !== "playing" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/90">
            {gameState === "gameover" && (
              <p className="text-xl font-heading text-primary mb-2">GAME OVER</p>
            )}
            <p className="text-lg mb-1">
              {gameState === "gameover" ? `SCORE: ${score}` : ""}
            </p>
            {highScore > 0 && (
              <p className="text-sm text-muted-foreground mb-4">
                HIGH SCORE: {highScore}
              </p>
            )}
            <p className="text-sm text-muted-foreground animate-pulse">
              {gameState === "idle" ? "PRESS SPACE OR TAP TO START" : "PRESS SPACE OR TAP TO RETRY"}
            </p>
          </div>
        )}
      </div>

      {/* Game instructions */}
      <p className="text-xs text-center text-muted-foreground mt-2 uppercase tracking-wider">
        SPACE / TAP TO JUMP • AVOID THE BUGS
      </p>
    </div>
  );
}
