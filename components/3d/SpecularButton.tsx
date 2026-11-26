"use client";

import React, { useRef, useState } from "react";
import { motion } from "motion/react";

interface SpecularButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  className?: string;
  variant?: "orange" | "dark" | "glass";
  glowColor?: string;
  size?: "sm" | "md" | "lg";
  ariaLabel?: string;
}

export default function SpecularButton({
  children,
  onClick,
  href,
  target,
  rel,
  className = "",
  variant = "orange",
  glowColor = "#ff5b13",
  size = "md",
  ariaLabel,
}: SpecularButtonProps) {
  const buttonRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCoords({ x, y });
  };

  const sizeClasses = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3.5 text-xs sm:text-sm",
    lg: "px-8 py-4 text-sm sm:text-base",
  }[size];

  const variantStyles = {
    orange: {
      bg: "bg-[#ff5b13] text-[#111210]",
      border: "border-[#ff7438]",
      rimGlow: "rgba(255, 255, 255, 0.7)",
      shadow: "shadow-[0_10px_25px_-5px_rgba(255,91,19,0.35)]",
    },
    dark: {
      bg: "bg-[#111210] text-[#faf7f2]",
      border: "border-white/15",
      rimGlow: glowColor,
      shadow: "shadow-[0_10px_25px_-5px_rgba(0,0,0,0.5)]",
    },
    glass: {
      bg: "bg-white/10 text-white backdrop-blur-md",
      border: "border-white/20",
      rimGlow: "rgba(255, 91, 19, 0.8)",
      shadow: "shadow-[0_8px_20px_-4px_rgba(0,0,0,0.25)]",
    },
  }[variant];

  const content = (
    <motion.div
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2 }}
      className={`relative inline-flex items-center justify-center font-bold tracking-wider uppercase rounded-full cursor-pointer select-none overflow-hidden transition-all duration-300 border ${variantStyles.border} ${variantStyles.bg} ${variantStyles.shadow} ${sizeClasses} ${className}`}
    >
      {/* Dynamic Specular Border Rim Light Follower */}
      <div
        className="pointer-events-none absolute -inset-[2px] rounded-full transition-opacity duration-300 z-0"
        style={{
          opacity: isHovered ? 1 : 0.25,
          background: `radial-gradient(120px circle at ${coords.x}% ${coords.y}%, ${variantStyles.rimGlow}, transparent 70%)`,
        }}
      />

      {/* Surface Gloss Sheen reflection */}
      <div
        className="pointer-events-none absolute inset-0 rounded-full transition-opacity duration-300 z-10"
        style={{
          opacity: isHovered ? 0.4 : 0,
          background: `radial-gradient(180px circle at ${coords.x}% ${coords.y}%, rgba(255,255,255,0.4), transparent 75%)`,
        }}
      />

      {/* Top Rim Highlight Glass Reflection */}
      <div className="pointer-events-none absolute inset-x-2 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent z-20" />

      {/* Button Content */}
      <span className="relative z-30 inline-flex items-center gap-2">
        {children}
      </span>
    </motion.div>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        className="inline-block text-decoration-none focus:outline-none"
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className="inline-block bg-transparent p-0 border-0 focus:outline-none"
    >
      {content}
    </button>
  );
}
