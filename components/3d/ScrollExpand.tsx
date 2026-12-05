"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import DecryptedText from "./DecryptedText";
import ShinyText from "./ShinyText";
import MagneticButton from "./MagneticButton";
import SpecularButton from "./SpecularButton";

interface ScrollExpandProps {
  children?: React.ReactNode;
}

export default function ScrollExpand({ children }: ScrollExpandProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Scale from compact rounded frame (0.86) to full bleed (1.0)
  const scale = useTransform(smoothProgress, [0, 0.75], [0.88, 1]);
  // Border radius reduces as it expands
  const borderRadius = useTransform(smoothProgress, [0, 0.75], ["36px", "0px"]);
  // Title parallax
  const titleY = useTransform(smoothProgress, [0, 0.75], [0, -40]);
  const textScale = useTransform(smoothProgress, [0, 0.75], [1, 1.06]);
  const indicatorOpacity = useTransform(smoothProgress, [0, 0.25], [1, 0]);

  return (
    <div ref={containerRef} className="relative h-[175vh] w-full">
      {/* Sticky expansion viewport */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden bg-[#faf7f2]">
        {/* Expanding Media Canvas Card */}
        <motion.div
          style={{
            scale,
            borderRadius,
          }}
          className="relative w-full h-[88vh] max-w-7xl mx-auto overflow-hidden bg-[#111210] text-[#faf7f2] shadow-2xl border border-white/10 flex flex-col justify-between p-6 sm:p-10 lg:p-12"
        >
          {/* Background Ambient Radial Glow & 3D Grid */}
          <div className="absolute inset-0 bg-grid-dark opacity-35 pointer-events-none" />
          <div className="absolute -top-32 -right-32 w-[550px] h-[550px] rounded-full bg-[#ff5b13]/25 blur-[120px] pointer-events-none animate-pulse-glow" />
          <div className="absolute -bottom-32 -left-32 w-[450px] h-[450px] rounded-full bg-[#ff5b13]/15 blur-[100px] pointer-events-none" />

          {/* Animated 3D Floating Wireframe Laser Ring */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[320px] rounded-[50%] border-2 border-[#ff5b13]/35 rotate-[-18deg] blur-[1px] pointer-events-none shadow-[0_0_60px_rgba(255,91,19,0.3)] animate-spin-slow" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[340px] rounded-[50%] border border-[#ff5b13]/15 rotate-[15deg] pointer-events-none" />

          {/* Top Bar inside Expanding Frame */}
          <div className="relative z-20 flex items-center justify-between text-xs font-mono text-[#faf7f2]/80 pb-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff5b13] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#ff5b13]"></span>
              </span>
              <span className="font-bold tracking-wider uppercase text-white">
                MAGDY JACOB · STUDIO 2026
              </span>
            </div>

            <div className="hidden sm:flex items-center gap-4 text-[11px] text-[#a39e94]">
              <span>ALEXANDRIA, EG</span>
              <span className="text-[#ff5b13]">✦</span>
              <span>SCROLL EXPAND EXPERIENCE</span>
            </div>
          </div>

          {/* Center Cinematic Content */}
          <motion.div
            style={{ y: titleY, scale: textScale }}
            className="relative z-20 my-auto text-center flex flex-col items-center justify-center max-w-4xl mx-auto px-4 py-4"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-bold uppercase tracking-widest mb-6">
              <span className="text-[#ff5b13]">✦</span>
              <DecryptedText
                text="CREATIVE FRONTEND & 3D STUDIO"
                speed={35}
                maxIterations={12}
                className="text-[#ff5b13] font-mono tracking-wider"
              />
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight text-white uppercase leading-[0.92]">
              CRAFTING DIGITAL <br />
              <ShinyText text="EXPERIENCES" speed={3.5} className="text-white" />{" "}
              <span className="text-[#ff5b13] text-glow">IN MOTION.</span>
            </h1>

            <p className="mt-6 text-sm sm:text-base lg:text-lg text-[#d5cfc5] max-w-2xl leading-relaxed">
              Transforming creative concepts into immersive, high-speed digital interfaces with React 19, Next.js, Framer Motion, and Three.js 3D depth.
            </p>

            {/* Metric badges */}
            <div className="mt-6 hidden md:flex items-center gap-6 text-xs text-[#a39e94] font-mono">
              <span className="flex items-center gap-2">
                <span className="text-[#ff5b13] font-bold">18+</span> Live Projects
              </span>
              <span>·</span>
              <span className="flex items-center gap-2">
                <span className="text-[#ff5b13] font-bold">4</span> Figma Studies
              </span>
              <span>·</span>
              <span className="flex items-center gap-2">
                <span className="text-[#ff5b13] font-bold">3D</span> Three.js WebGL
              </span>
            </div>

            {/* Action buttons with Specular Reflection */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <SpecularButton href="/projects" variant="orange" size="md">
                <span>Explore Projects</span>
                <span>→</span>
              </SpecularButton>

              <SpecularButton href="/contact" variant="glass" size="md">
                <span>Get In Touch</span>
              </SpecularButton>
            </div>
          </motion.div>

          {/* Bottom Bar inside Expanding Frame */}
          <div className="relative z-20 flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/10 text-xs">
            <div className="flex items-center gap-2 font-mono text-[11px] text-[#a39e94]">
              <span className="text-[#ff5b13] font-bold">&lt;3D /&gt;</span>
              <span>Interactive Viewport · Scroll to Expand</span>
            </div>

            <motion.div
              style={{ opacity: indicatorOpacity }}
              className="flex items-center gap-2 text-[11px] font-semibold text-[#ff5b13] animate-bounce"
            >
              <span>Scroll down to expand viewport & enter site</span>
              <span>↓</span>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {children}
    </div>
  );
}
