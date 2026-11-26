"use client";

import React, { useEffect, useRef } from "react";

interface BalatroBackgroundProps {
  className?: string;
  color1?: string;
  color2?: string;
  color3?: string;
  spinSpeed?: number;
  pixelation?: number;
}

export default function BalatroBackground({
  className = "w-full h-full",
  color1 = "#111210",
  color2 = "#ff5b13",
  color3 = "#2a1508",
  spinSpeed = 0.8,
  pixelation = 3,
}: BalatroBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;

    const handleResize = () => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width / pixelation));
      canvas.height = Math.max(1, Math.floor(rect.height / pixelation));
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    const parseHex = (hex: string) => {
      const c = hex.replace("#", "");
      return {
        r: parseInt(c.substring(0, 2), 16),
        g: parseInt(c.substring(2, 4), 16),
        b: parseInt(c.substring(4, 6), 16),
      };
    };

    const c1 = parseHex(color1);
    const c2 = parseHex(color2);
    const c3 = parseHex(color3);

    // Procedural Balatro Swirling Vortex loop
    const render = () => {
      time += 0.018 * spinSpeed;
      const width = canvas.width;
      const height = canvas.height;

      if (width === 0 || height === 0) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      const imgData = ctx.createImageData(width, height);
      const data = imgData.data;

      const cx = width / 2;
      const cy = height / 2;
      const maxDist = Math.sqrt(cx * cx + cy * cy);

      for (let y = 0; y < height; y++) {
        const dy = y - cy;
        for (let x = 0; x < width; x++) {
          const dx = x - cx;
          const dist = Math.sqrt(dx * dx + dy * dy) / maxDist;
          const angle = Math.atan2(dy, dx);

          // Balatro domain warping trigonometric formula
          const v1 = Math.sin(angle * 3 + time + dist * 6);
          const v2 = Math.cos(dist * 8 - time * 1.5 + v1 * 1.5);
          const v3 = Math.sin((x * 0.04) + (y * 0.04) + v2 * 2 + time);

          const factor = (v1 + v2 + v3 + 3) / 6;

          let r, g, b;
          if (factor < 0.5) {
            const t = factor * 2;
            r = c1.r + (c3.r - c1.r) * t;
            g = c1.g + (c3.g - c1.g) * t;
            b = c1.b + (c3.b - c1.b) * t;
          } else {
            const t = (factor - 0.5) * 2;
            r = c3.r + (c2.r - c3.r) * t;
            g = c3.g + (c2.g - c3.g) * t;
            b = c3.b + (c2.b - c3.b) * t;
          }

          const idx = (y * width + x) * 4;
          data[idx] = r;
          data[idx + 1] = g;
          data[idx + 2] = b;
          data[idx + 3] = 255;
        }
      }

      ctx.putImageData(imgData, 0, 0);
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [color1, color2, color3, spinSpeed, pixelation]);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <canvas
        ref={canvasRef}
        className="w-full h-full object-cover filter contrast-125 opacity-75"
        style={{
          imageRendering: "pixelated",
        }}
      />
      {/* Soft Vignette Overlay */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111210] via-transparent to-[#111210]/80" />
      <div className="pointer-events-none absolute inset-0 bg-radial-vignette opacity-60" />
    </div>
  );
}
