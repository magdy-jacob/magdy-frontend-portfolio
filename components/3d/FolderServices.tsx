"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CAPABILITIES } from "../../data/portfolio-data";
import SpecularButton from "./SpecularButton";

export default function FolderServices() {
  const [isOpen, setIsOpen] = useState(true);
  const [activePageIndex, setActivePageIndex] = useState(0);

  const activeService = CAPABILITIES[activePageIndex];

  return (
    <div className="relative w-full py-6">
      {/* Folder Control & Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#ff5b13] mb-1">
            <span>✦</span>
            <span>Interactive 3D Portfolio Dossier</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#111210]">
            Tactile Services Folder
          </h3>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider border border-[#e5dfd5] bg-white text-[#111210] hover:border-[#ff5b13] hover:text-[#ff5b13] transition-colors shadow-sm"
          >
            {isOpen ? "Close Folder Flap" : "Open Folder Flap"}
          </button>
        </div>
      </div>

      {/* 3D Perspective Folder Container */}
      <div
        className="relative mx-auto max-w-5xl min-h-[500px] sm:min-h-[540px] flex items-center justify-center"
        style={{ perspective: "1400px" }}
      >
        {/* Back Cover of Folder */}
        <div className="relative w-full rounded-3xl bg-[#1c1d1a] border border-[#2e3029] shadow-2xl p-6 sm:p-10 text-[#faf7f2] overflow-visible">
          {/* Top Folder Tab Header */}
          <div className="absolute -top-7 left-8 px-6 py-2 rounded-t-2xl bg-[#1c1d1a] border-t border-x border-[#2e3029] text-xs font-mono font-bold tracking-widest text-[#ff5b13] flex items-center gap-2 shadow-sm">
            <span>📁</span>
            <span>MAGDY JACOB · SERVICES DOSSIER</span>
          </div>

          {/* Pickable Page Tabs at top right */}
          <div className="flex flex-wrap items-center gap-2 mb-8 pt-2 border-b border-white/10 pb-4">
            <span className="text-xs font-mono text-[#a39e94] mr-2">
              PICK SERVICE SHEET:
            </span>
            {CAPABILITIES.map((cap, idx) => (
              <button
                key={cap.number}
                type="button"
                onClick={() => {
                  setActivePageIndex(idx);
                  if (!isOpen) setIsOpen(true);
                }}
                className={`relative px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 ${
                  activePageIndex === idx
                    ? "bg-[#ff5b13] text-[#111210] shadow-lg shadow-[#ff5b13]/30 -translate-y-1"
                    : "bg-white/5 text-[#a39e94] hover:bg-white/10 hover:text-white"
                }`}
              >
                <span>{cap.number}</span>
                <span className="hidden sm:inline ml-1.5">{cap.title.split("&")[0]}</span>
              </button>
            ))}
          </div>

          {/* Inside Pickable Page Sheet Content */}
          <div className="relative min-h-[300px] z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePageIndex}
                initial={{ opacity: 0, y: 15, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -15, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="rounded-2xl bg-[#242521] border border-white/10 p-6 sm:p-8 shadow-inner"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#ff5b13] text-[#111210]">
                        SHEET #{activeService.number}
                      </span>
                      <span className="text-xs font-mono text-[#a39e94]">
                        AVAILABLE FOR ENGAGEMENT
                      </span>
                    </div>

                    <h4 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                      {activeService.title}
                    </h4>

                    <p className="text-sm text-[#cfc8bc] leading-relaxed">
                      {activeService.description}
                    </p>

                    <div className="pt-2">
                      <SpecularButton
                        href="/contact"
                        variant="orange"
                        size="sm"
                      >
                        <span>Commission This Service</span>
                        <span>→</span>
                      </SpecularButton>
                    </div>
                  </div>

                  {/* Highlights / Deliverables checklist */}
                  <div className="lg:col-span-5 rounded-xl bg-[#181916] border border-white/10 p-5 space-y-3">
                    <h5 className="text-xs font-bold uppercase tracking-wider text-[#ff5b13] font-mono">
                      Key Deliverables & Stack
                    </h5>
                    <div className="space-y-2">
                      {activeService.details.map((detail, dIdx) => (
                        <div
                          key={dIdx}
                          className="flex items-start gap-2.5 text-xs text-[#d5cfc5]"
                        >
                          <span className="text-[#ff5b13] font-bold">✔</span>
                          <span>{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 3D Hinged Flap that drops open */}
          <motion.div
            initial={false}
            animate={{
              rotateX: isOpen ? -115 : 0,
              opacity: isOpen ? 0.35 : 1,
              pointerEvents: isOpen ? "none" : "auto",
            }}
            transition={{
              duration: 0.65,
              ease: [0.16, 1, 0.3, 1],
            }}
            style={{
              transformOrigin: "bottom center",
              transformStyle: "preserve-3d",
            }}
            onClick={() => !isOpen && setIsOpen(true)}
            className="absolute inset-0 rounded-3xl bg-gradient-to-t from-[#2a2c26] to-[#1e1f1b] border-2 border-[#ff5b13]/60 shadow-[0_25px_50px_rgba(0,0,0,0.8)] z-30 cursor-pointer flex flex-col items-center justify-center p-8 text-center"
          >
            {!isOpen && (
              <div className="space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#ff5b13] text-[#111210] flex items-center justify-center text-3xl mx-auto shadow-xl animate-bounce">
                  📂
                </div>
                <h4 className="text-2xl font-black text-white">
                  CONFIDENTIAL SERVICES DOSSIER
                </h4>
                <p className="text-xs text-[#a39e94] max-w-sm mx-auto">
                  Click to drop folder flap open and inspect pickable service
                  sheets with pricing, deliverables, and tools.
                </p>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ff5b13] text-[#111210] text-xs font-bold uppercase">
                  <span>Open Folder</span>
                  <span>↓</span>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
