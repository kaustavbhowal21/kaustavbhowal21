"use client";

import React, { useEffect, useRef } from "react";

interface GraphNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

function resolveIsDarkMode(): boolean {
  if (typeof document === "undefined") return false;
  const meta = document.querySelector('meta[name="color-scheme"]')?.getAttribute("content");
  if (meta === "dark") return true;
  if (meta === "light") return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function GraphConstellationBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const darkMq = window.matchMedia("(prefers-color-scheme: dark)");

    let width = window.innerWidth;
    let height = window.innerHeight;
    let isDark = resolveIsDarkMode();
    let rafId = 0;

    const pointer = {
      active: false,
      x: -9999,
      y: -9999,
      smoothX: -9999,
      smoothY: -9999,
    };

    const nodes: GraphNode[] = [];

    const seedNodes = () => {
      nodes.length = 0;
      const targetCount = Math.min(115, Math.max(48, Math.floor((width * height) / 11500)));
      for (let i = 0; i < targetCount; i++) {
        // Deterministic-feeling spread mixed with slight jitter
        const angle = i * 2.3999632;
        const speed = 0.18 + (i % 4) * 0.05;
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: i % 4 === 0 ? 2.8 : 2.1,
        });
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedNodes();
    };

    const drawFrame = (animateMotion: boolean) => {
      ctx.clearRect(0, 0, width, height);

      if (pointer.active) {
        if (pointer.smoothX < -1000) {
          pointer.smoothX = pointer.x;
          pointer.smoothY = pointer.y;
        } else {
          pointer.smoothX += (pointer.x - pointer.smoothX) * 0.18;
          pointer.smoothY += (pointer.y - pointer.smoothY) * 0.18;
        }
      }

      const baseRgb = isDark ? "96, 165, 250" : "30, 58, 95";
      const accentRgb = isDark ? "255, 107, 74" : "214, 64, 36";
      const maxEdgeDist = 175;
      const maxCursorDist = 235;

      // Subtle radial aura near active pointer
      if (pointer.active && pointer.smoothX > -1000) {
        const halo = ctx.createRadialGradient(
          pointer.smoothX,
          pointer.smoothY,
          0,
          pointer.smoothX,
          pointer.smoothY,
          maxCursorDist
        );
        halo.addColorStop(0, `rgba(${accentRgb}, ${isDark ? 0.2 : 0.14})`);
        halo.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = halo;
        ctx.fillRect(
          pointer.smoothX - maxCursorDist,
          pointer.smoothY - maxCursorDist,
          maxCursorDist * 2,
          maxCursorDist * 2
        );
      }

      // Advance positions
      if (animateMotion) {
        for (const n of nodes) {
          n.x += n.vx;
          n.y += n.vy;

          if (n.x < -12) n.x = width + 12;
          else if (n.x > width + 12) n.x = -12;

          if (n.y < -12) n.y = height + 12;
          else if (n.y > height + 12) n.y = -12;
        }
      }

      // Draw node-to-node graph edges
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < maxEdgeDist * maxEdgeDist) {
            const dist = Math.sqrt(d2);
            const alpha = (1 - dist / maxEdgeDist) * (isDark ? 0.52 : 0.4);
            ctx.strokeStyle = `rgba(${baseRgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw cursor edges & vertices
      for (const n of nodes) {
        let cursorInfluence = 0;
        if (pointer.active && pointer.smoothX > -1000) {
          const dx = n.x - pointer.smoothX;
          const dy = n.y - pointer.smoothY;
          const dist = Math.hypot(dx, dy);
          if (dist < maxCursorDist) {
            cursorInfluence = 1 - dist / maxCursorDist;
            ctx.strokeStyle = `rgba(${accentRgb}, ${(cursorInfluence * (isDark ? 0.96 : 0.88)).toFixed(3)})`;
            ctx.lineWidth = 1.4 + cursorInfluence * 1.2;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(pointer.smoothX, pointer.smoothY);
            ctx.stroke();
          }
        }

        ctx.fillStyle =
          cursorInfluence > 0.08
            ? `rgba(${accentRgb}, ${(0.72 + cursorInfluence * 0.28).toFixed(3)})`
            : `rgba(${baseRgb}, ${isDark ? 0.82 : 0.65})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius + cursorInfluence * 2.0, 0, Math.PI * 2);
        ctx.fill();
      }

      if (pointer.active && pointer.smoothX > -1000) {
        ctx.fillStyle = `rgba(${accentRgb}, ${isDark ? 0.85 : 0.75})`;
        ctx.beginPath();
        ctx.arc(pointer.smoothX, pointer.smoothY, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const tick = () => {
      drawFrame(true);
      rafId = requestAnimationFrame(tick);
    };

    const startOrStatic = () => {
      stopLoop();
      if (reducedMotionMq.matches || document.hidden) {
        drawFrame(false);
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      pointer.active = true;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
      pointer.smoothX = -9999;
      pointer.smoothY = -9999;
    };

    const syncTheme = () => {
      isDark = resolveIsDarkMode();
      if (reducedMotionMq.matches) drawFrame(false);
    };

    const metaEl = document.querySelector('meta[name="color-scheme"]');
    const metaObserver = metaEl
      ? new MutationObserver(syncTheme)
      : null;
    if (metaEl && metaObserver) {
      metaObserver.observe(metaEl, { attributes: true, attributeFilter: ["content"] });
    }

    const onResize = () => {
      resize();
      if (reducedMotionMq.matches) drawFrame(false);
    };

    resize();
    startOrStatic();

    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("blur", onPointerLeave);
    document.addEventListener("visibilitychange", startOrStatic);
    reducedMotionMq.addEventListener("change", startOrStatic);
    darkMq.addEventListener("change", syncTheme);

    return () => {
      stopLoop();
      metaObserver?.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("blur", onPointerLeave);
      document.removeEventListener("visibilitychange", startOrStatic);
      reducedMotionMq.removeEventListener("change", startOrStatic);
      darkMq.removeEventListener("change", syncTheme);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="no-print fixed inset-0 z-0 pointer-events-none"
    />
  );
}
