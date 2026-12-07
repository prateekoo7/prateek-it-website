"use client";

import { useEffect, useRef } from "react";

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  accent: boolean;
}

interface SignalPulse {
  fromIdx: number;
  toIdx: number;
  progress: number;
  speed: number;
  secondary: boolean;
}

/**
 * Lightweight, GPU-friendly Canvas 2D technology network background.
 * Renders subtle drifting engineering nodes, thin mesh links, and moving data-packet pulses
 * that adapt to Light/Dark themes and pause when tab is hidden or reduced-motion is enabled.
 */
export function GlobalTechCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, width < 768 ? 1.5 : 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, width < 768 ? 1.5 : 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const nodeCount = width < 640 ? 18 : width < 1024 ? 26 : 36;
    const linkDistance = width < 640 ? 150 : 195;

    const nodes: NodePoint[] = Array.from({ length: nodeCount }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.34,
      vy: (Math.random() - 0.5) * 0.34,
      radius: idx % 4 === 0 ? 2.4 : 1.6,
      accent: idx % 3 === 0,
    }));

    const pulses: SignalPulse[] = Array.from({ length: 6 }, (_, idx) => ({
      fromIdx: idx % nodeCount,
      toIdx: (idx + 3) % nodeCount,
      progress: Math.random(),
      speed: 0.008 + Math.random() * 0.008,
      secondary: idx % 2 === 1,
    }));

    const pointer = { x: -9999, y: -9999, active: false };

    const handlePointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);

    let rafId = 0;
    let isHidden = document.hidden;

    const readThemeColors = () => {
      const isDark = document.documentElement.classList.contains("dark");
      return {
        isDark,
        primaryRgb: isDark ? "56, 225, 180" : "11, 110, 88",
        secondaryRgb: isDark ? "96, 165, 250" : "37, 99, 235",
        lineBaseAlpha: isDark ? 0.19 : 0.14,
        nodeAlpha: isDark ? 0.48 : 0.34,
      };
    };

    const drawFrame = () => {
      const { primaryRgb, secondaryRgb, lineBaseAlpha, nodeAlpha } =
        readThemeColors();

      ctx.clearRect(0, 0, width, height);

      // Update nodes gently
      if (!reducedMotion) {
        for (const n of nodes) {
          n.x += n.vx;
          n.y += n.vy;

          if (n.x < -20) n.x = width + 20;
          if (n.x > width + 20) n.x = -20;
          if (n.y < -20) n.y = height + 20;
          if (n.y > height + 20) n.y = -20;
        }
      }

      // Draw mesh connections
      const validPairs: [number, number][] = [];
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDistance) {
            validPairs.push([i, j]);
            const strength = 1 - dist / linkDistance;
            const alpha = strength * lineBaseAlpha;
            ctx.strokeStyle = `rgba(${a.accent ? secondaryRgb : primaryRgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Subtle interactive pointer link on desktop
        if (pointer.active && width >= 768) {
          const pdx = a.x - pointer.x;
          const pdy = a.y - pointer.y;
          const pdist = Math.hypot(pdx, pdy);
          if (pdist < 170) {
            const pAlpha = (1 - pdist / 170) * 0.28;
            ctx.strokeStyle = `rgba(${secondaryRgb}, ${pAlpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      for (const n of nodes) {
        const rgb = n.accent ? secondaryRgb : primaryRgb;
        ctx.fillStyle = `rgba(${rgb}, ${nodeAlpha})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fill();

        if (n.radius > 2) {
          ctx.strokeStyle = `rgba(${rgb}, ${(nodeAlpha * 0.45).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.radius + 3.2, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // Draw animated data-packet pulses moving along active edges
      if (!reducedMotion && validPairs.length > 0) {
        for (const p of pulses) {
          const a = nodes[p.fromIdx];
          const b = nodes[p.toIdx];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);

          if (dist >= linkDistance || p.progress >= 1) {
            const pair =
              validPairs[Math.floor(Math.random() * validPairs.length)];
            p.fromIdx = pair[0];
            p.toIdx = pair[1];
            p.progress = 0;
          } else {
            p.progress += p.speed;
            const px = a.x + (b.x - a.x) * p.progress;
            const py = a.y + (b.y - a.y) * p.progress;
            const rgb = p.secondary ? secondaryRgb : primaryRgb;

            // Outer soft glow
            ctx.fillStyle = `rgba(${rgb}, 0.22)`;
            ctx.beginPath();
            ctx.arc(px, py, 5.5, 0, Math.PI * 2);
            ctx.fill();

            // Crisp core packet
            ctx.fillStyle = `rgba(${rgb}, 0.85)`;
            ctx.beginPath();
            ctx.arc(px, py, 2.1, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      if (!reducedMotion && !isHidden) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const handleVisibility = () => {
      isHidden = document.hidden;
      if (!isHidden && !reducedMotion) {
        window.cancelAnimationFrame(rafId);
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    drawFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
