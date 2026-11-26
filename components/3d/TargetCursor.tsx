"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

interface TargetCursorProps {
  color?: string;
  size?: number;
}

export default function TargetCursor({
  color = "#ff5b13",
  size = 32,
}: TargetCursorProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth spring physics for fluid trailing
  const springX = useSpring(mouseX, { stiffness: 450, damping: 28 });
  const springY = useSpring(mouseY, { stiffness: 450, damping: 28 });

  useEffect(() => {
    // Check if device supports fine hover
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
    if (isTouchDevice) return;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactive = target.closest(
        'button, a, input, textarea, select, [role="button"], .clickable, summary'
      );
      setIsHovered(!!interactive);
    };

    const handleMouseLeaveWindow = () => setIsVisible(false);
    const handleMouseEnterWindow = () => setIsVisible(true);

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseleave", handleMouseLeaveWindow);
    document.addEventListener("mouseenter", handleMouseEnterWindow);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeaveWindow);
      document.removeEventListener("mouseenter", handleMouseEnterWindow);
    };
  }, [mouseX, mouseY, isVisible]);

  if (!isVisible) return null;

  const currentSize = isHovered ? size * 1.5 : isClicked ? size * 0.85 : size;
  const bracketLength = isHovered ? 8 : 6;
  const bracketStroke = 1.75;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden select-none">
      {/* Outer Targeting Crosshair Box */}
      <motion.div
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
          width: currentSize,
          height: currentSize,
        }}
        animate={{
          rotate: isHovered ? 90 : 0,
        }}
        transition={{
          rotate: { duration: 0.35, ease: "easeOut" },
        }}
        className="relative flex items-center justify-center pointer-events-none"
      >
        {/* Top-Left Bracket */}
        <span
          className="absolute top-0 left-0 transition-colors duration-200"
          style={{
            width: bracketLength,
            height: bracketLength,
            borderTop: `${bracketStroke}px solid ${color}`,
            borderLeft: `${bracketStroke}px solid ${color}`,
          }}
        />

        {/* Top-Right Bracket */}
        <span
          className="absolute top-0 right-0 transition-colors duration-200"
          style={{
            width: bracketLength,
            height: bracketLength,
            borderTop: `${bracketStroke}px solid ${color}`,
            borderRight: `${bracketStroke}px solid ${color}`,
          }}
        />

        {/* Bottom-Left Bracket */}
        <span
          className="absolute bottom-0 left-0 transition-colors duration-200"
          style={{
            width: bracketLength,
            height: bracketLength,
            borderBottom: `${bracketStroke}px solid ${color}`,
            borderLeft: `${bracketStroke}px solid ${color}`,
          }}
        />

        {/* Bottom-Right Bracket */}
        <span
          className="absolute bottom-0 right-0 transition-colors duration-200"
          style={{
            width: bracketLength,
            height: bracketLength,
            borderBottom: `${bracketStroke}px solid ${color}`,
            borderRight: `${bracketStroke}px solid ${color}`,
          }}
        />

        {/* Hover Crosshair Marks (Tick lines) */}
        {isHovered && (
          <>
            <span
              className="absolute -top-1 w-[1px] h-2 bg-[#ff5b13] opacity-80"
              style={{ left: "50%", transform: "translateX(-50%)" }}
            />
            <span
              className="absolute -bottom-1 w-[1px] h-2 bg-[#ff5b13] opacity-80"
              style={{ left: "50%", transform: "translateX(-50%)" }}
            />
            <span
              className="absolute -left-1 h-[1px] w-2 bg-[#ff5b13] opacity-80"
              style={{ top: "50%", transform: "translateY(-50%)" }}
            />
            <span
              className="absolute -right-1 h-[1px] w-2 bg-[#ff5b13] opacity-80"
              style={{ top: "50%", transform: "translateY(-50%)" }}
            />
          </>
        )}
      </motion.div>

      {/* Center Precision Aim Dot (Direct tracking without lag) */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        className="absolute w-2 h-2 rounded-full pointer-events-none"
      >
        <span
          className="block w-full h-full rounded-full"
          style={{
            backgroundColor: color,
            boxShadow: isHovered
              ? `0 0 12px ${color}, 0 0 4px #ffffff`
              : `0 0 6px ${color}`,
          }}
        />
      </motion.div>
    </div>
  );
}
