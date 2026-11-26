"use client";

import React from "react";
import { motion } from "motion/react";

const TECH_ITEMS = [
  "NEXT.JS 16",
  "REACT 19",
  "TYPESCRIPT",
  "THREE.JS & WEBGL",
  "FRAMER MOTION",
  "TAILWIND CSS",
  "SCROLL EXPAND",
  "3D PERSPECTIVE",
  "SUPABASE",
  "API INTEGRATION",
];

export default function Marquee3D() {
  return (
    <div className="relative w-full py-8 overflow-hidden bg-[#111210] border-y border-white/10 my-10 select-none">
      {/* 3D Perspective Ribbon with glowing orange star separators */}
      <div className="relative flex overflow-x-hidden transform -rotate-1 scale-105">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          className="flex flex-nowrap items-center gap-10 whitespace-nowrap text-sm sm:text-base font-black tracking-widest text-[#faf7f2] uppercase font-mono"
        >
          {[...TECH_ITEMS, ...TECH_ITEMS, ...TECH_ITEMS].map((item, index) => (
            <div key={index} className="flex items-center gap-10">
              <span className="hover:text-[#ff5b13] transition-colors">{item}</span>
              <span className="text-[#ff5b13] text-lg font-bold">✳</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
