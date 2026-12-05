"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { Project } from "../../data/portfolio-data";
import SpecularButton from "./SpecularButton";

interface DomeGalleryProps {
  projects: Project[];
}

export default function DomeGallery({ projects }: DomeGalleryProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ x: -10, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const dragStart = useRef({ x: 0, y: 0 });
  const lastRotation = useRef({ x: -10, y: 0 });
  const velocity = useRef({ x: 0, y: 0 });
  const animationFrameId = useRef<number | null>(null);

  // Auto-spin inertia loop
  useEffect(() => {
    let lastTime = performance.now();

    const loop = (currentTime: number) => {
      const delta = (currentTime - lastTime) / 1000;
      lastTime = currentTime;

      if (!isDragging) {
        // Slow continuous idle rotation if velocity is low
        if (Math.abs(velocity.current.y) < 0.1 && Math.abs(velocity.current.x) < 0.1) {
          velocity.current.y = 1.8; // subtle auto-spin
        } else {
          // Decay velocity with friction
          velocity.current.x *= 0.94;
          velocity.current.y *= 0.94;
        }

        setRotation((prev) => ({
          x: Math.max(-35, Math.min(35, prev.x + velocity.current.x * delta * 40)),
          y: prev.y + velocity.current.y * delta * 20,
        }));
      }

      animationFrameId.current = requestAnimationFrame(loop);
    };

    animationFrameId.current = requestAnimationFrame(loop);
    return () => {
      if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
    };
  }, [isDragging]);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY };
    lastRotation.current = { ...rotation };
    velocity.current = { x: 0, y: 0 };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;

    const newRotY = lastRotation.current.y + dx * 0.35;
    const newRotX = Math.max(-35, Math.min(35, lastRotation.current.x - dy * 0.25));

    velocity.current = {
      x: -dy * 0.15,
      y: dx * 0.2,
    };

    setRotation({ x: newRotX, y: newRotY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Touch support for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    setIsDragging(true);
    dragStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    lastRotation.current = { ...rotation };
    velocity.current = { x: 0, y: 0 };
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - dragStart.current.x;
    const dy = e.touches[0].clientY - dragStart.current.y;

    const newRotY = lastRotation.current.y + dx * 0.45;
    const newRotX = Math.max(-35, Math.min(35, lastRotation.current.x - dy * 0.3));

    velocity.current = {
      x: -dy * 0.2,
      y: dx * 0.25,
    };

    setRotation({ x: newRotX, y: newRotY });
  };

  // Layout items onto 2 stacked rings of the dome
  const radius = 620; // dome curvature depth
  const total = projects.length;
  const itemsPerRow = Math.ceil(total / 2);

  return (
    <div className="relative w-full overflow-hidden rounded-3xl bg-[#111210] border border-white/10 shadow-2xl py-12 select-none">
      {/* Top Controls & Status */}
      <div className="relative z-20 flex flex-col sm:flex-row items-center justify-between gap-4 px-6 sm:px-12 pb-6 border-b border-white/10 text-xs font-mono">
        <div className="flex items-center gap-3 text-white">
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff5b13] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#ff5b13]"></span>
          </span>
          <span className="font-bold tracking-wider uppercase">
            3D DOME GALLERY · {total} PRODUCTION WORKS
          </span>
        </div>

        <div className="flex items-center gap-2 text-[#a39e94] text-[11px]">
          <span className="text-[#ff5b13]">✦</span>
          <span>Click & Drag to Orbit · Click Card to Inspect</span>
        </div>
      </div>

      {/* 3D Curved Hemispheric Canvas Viewport */}
      <div
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleMouseUp}
        className={`relative h-[560px] sm:h-[640px] w-full flex items-center justify-center cursor-grab active:cursor-grabbing overflow-hidden`}
        style={{
          perspective: "1100px",
          perspectiveOrigin: "50% 50%",
        }}
      >
        {/* Ambient Dome Lighting Glows */}
        <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-30" />
        <div className="pointer-events-none absolute w-[600px] h-[600px] rounded-full bg-[#ff5b13]/15 blur-[120px]" />

        {/* 3D Rotating Sphere / Dome Rig */}
        <div
          className="relative w-0 h-0 transition-transform duration-75 ease-out"
          style={{
            transformStyle: "preserve-3d",
            transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
          }}
        >
          {projects.map((project, index) => {
            const row = index < itemsPerRow ? 0 : 1;
            const indexInRow = row === 0 ? index : index - itemsPerRow;
            const rowCount = row === 0 ? itemsPerRow : total - itemsPerRow;

            // Angle around Y axis
            const angleY = (indexInRow / rowCount) * 360;
            // Latitude offset (top ring tilted slightly down, bottom ring tilted slightly up)
            const angleX = row === 0 ? -12 : 14;
            const yOffset = row === 0 ? -110 : 120;

            return (
              <div
                key={project.id}
                className="absolute left-0 top-0 cursor-pointer"
                style={{
                  transformStyle: "preserve-3d",
                  transform: `rotateY(${angleY}deg) rotateX(${angleX}deg) translateZ(${radius}px) translateY(${yOffset}px)`,
                }}
                onClick={() => setSelectedProject(project)}
              >
                {/* 3D Card Tile */}
                <div className="group relative w-56 sm:w-64 h-36 sm:h-40 -translate-x-1/2 -translate-y-1/2 rounded-2xl overflow-hidden bg-[#181916] border border-white/15 shadow-[0_15px_30px_rgba(0,0,0,0.6)] transition-all duration-300 hover:scale-110 hover:border-[#ff5b13] hover:shadow-[0_20px_40px_rgba(255,91,19,0.35)]">
                  {/* Image */}
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="260px"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                  {/* Top Category Badge */}
                  <div className="absolute top-2.5 left-2.5 z-10">
                    <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-[#111210]/90 text-white backdrop-blur-md border border-white/10">
                      {project.category}
                    </span>
                  </div>

                  {/* Bottom Title & Link hint */}
                  <div className="absolute bottom-2.5 inset-x-2.5 z-10 flex items-center justify-between">
                    <div className="truncate">
                      <h4 className="text-xs font-bold text-white truncate group-hover:text-[#ff5b13] transition-colors">
                        {project.name}
                      </h4>
                      <p className="text-[10px] text-[#a39e94] truncate font-mono">
                        {project.stack.split("·")[0]}
                      </p>
                    </div>

                    <div className="flex-shrink-0 w-7 h-7 rounded-full bg-[#ff5b13] text-[#111210] flex items-center justify-center font-bold text-xs shadow-md">
                      ↗
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Project Modal Popup on Click */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-2xl rounded-3xl bg-[#181916] border border-white/15 text-[#faf7f2] overflow-hidden shadow-2xl p-6 sm:p-8"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="absolute top-5 right-5 z-20 flex items-center justify-center w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                aria-label="Close modal"
              >
                ✕
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
                <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/10 bg-black">
                  <Image
                    src={selectedProject.image}
                    alt={selectedProject.alt}
                    fill
                    className="object-cover object-top"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#ff5b13] text-[#111210]">
                      {selectedProject.category}
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <span className="text-[11px] font-mono text-[#a39e94]">
                      #{selectedProject.number} · {selectedProject.role}
                    </span>
                    <h3 className="text-2xl font-black text-white mt-1">
                      {selectedProject.name}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-[#c8c2b7] leading-relaxed">
                    {selectedProject.summary}
                  </p>

                  <div className="pt-2 text-xs font-mono text-[#ff5b13]">
                    {selectedProject.stack}
                  </div>

                  <div className="pt-4 flex items-center gap-3">
                    <SpecularButton
                      href={selectedProject.url}
                      target="_blank"
                      rel="noreferrer"
                      variant="orange"
                      size="sm"
                    >
                      <span>Visit Live Website</span>
                      <span>↗</span>
                    </SpecularButton>

                    {selectedProject.github && (
                      <SpecularButton
                        href={selectedProject.github}
                        target="_blank"
                        rel="noreferrer"
                        variant="glass"
                        size="sm"
                      >
                        <span>View Source</span>
                        <span>↗</span>
                      </SpecularButton>
                    )}

                    <button
                      type="button"
                      onClick={() => setSelectedProject(null)}
                      className="px-4 py-2 rounded-full text-xs font-semibold text-[#a39e94] hover:text-white transition-colors"
                    >
                      Back to Dome
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
