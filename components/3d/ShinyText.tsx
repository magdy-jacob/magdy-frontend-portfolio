"use client";

import React from "react";

interface ShinyTextProps {
  text: string;
  className?: string;
  disabled?: boolean;
  speed?: number; // seconds
  shimmerColor?: string;
}

export default function ShinyText({
  text,
  className = "",
  disabled = false,
  speed = 4,
  shimmerColor = "rgba(255, 255, 255, 0.8)",
}: ShinyTextProps) {
  if (disabled) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span
      className={`inline-block bg-clip-text text-transparent bg-gradient-to-r from-inherit via-white to-inherit bg-[length:200%_100%] animate-shine ${className}`}
      style={{
        animationDuration: `${speed}s`,
        backgroundImage: `linear-gradient(115deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.7) 35%, #ffffff 50%, rgba(255,91,19,0.9) 58%, rgba(255,255,255,0.4) 100%)`,
      }}
    >
      {text}
    </span>
  );
}
