"use client";

import { useEffect, useRef } from "react";

interface Firefly {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  fadeSpeed: number;
  maxOpacity: number;
}

export default function Fireflies() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let fireflies: Firefly[] = [];
    const maxFireflies = 40;

    const resizeCanvas = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    // Initialize fireflies
    for (let i = 0; i < maxFireflies; i++) {
      const maxOpacity = 0.3 + Math.random() * 0.6;
      fireflies.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: 1.5 + Math.random() * 2.5,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: (Math.random() - 0.5) * 0.4,
        opacity: Math.random() * maxOpacity,
        fadeSpeed: 0.003 + Math.random() * 0.005,
        maxOpacity,
      });
    }

    const drawFireflies = () => {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      fireflies.forEach((firefly) => {
        // Move
        firefly.x += firefly.speedX;
        firefly.y += firefly.speedY;

        // Bounce/Wrap boundaries
        if (firefly.x < 0 || firefly.x > canvas.width) firefly.speedX *= -1;
        if (firefly.y < 0 || firefly.y > canvas.height) firefly.speedY *= -1;

        // Oscillate opacity
        firefly.opacity += firefly.fadeSpeed;
        if (firefly.opacity > firefly.maxOpacity || firefly.opacity < 0.05) {
          firefly.fadeSpeed *= -1;
        }

        // Clip opacity
        firefly.opacity = Math.max(0.01, Math.min(firefly.maxOpacity, firefly.opacity));

        // Draw glowing particle
        const gradient = ctx.createRadialGradient(
          firefly.x,
          firefly.y,
          0,
          firefly.x,
          firefly.y,
          firefly.size * 3
        );
        gradient.addColorStop(0, `rgba(223, 193, 93, ${firefly.opacity})`);
        gradient.addColorStop(0.4, `rgba(223, 193, 93, ${firefly.opacity * 0.4})`);
        gradient.addColorStop(1, "rgba(223, 193, 93, 0)");

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(firefly.x, firefly.y, firefly.size * 3, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(drawFireflies);
    };

    drawFireflies();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10"
      style={{ mixBlendMode: "screen" }}
    />
  );
}
