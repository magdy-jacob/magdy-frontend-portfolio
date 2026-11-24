"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { DESIGNS } from "../../data/portfolio-data";

export default function FigmaSection() {
  return (
    <section className="py-16 sm:py-24 bg-[#faf7f2] border-t border-[#e5dfd5]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#ff5b13] mb-3">
              <span>✦</span>
              <span>Visual Design & Prototyping</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#111210] tracking-tight leading-tight">
              Concept Studies & <span className="text-[#ff5b13]">Figma Designs.</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#736e65] max-w-md">
            Before jumping into code, exploring visual hierarchy, bold branding palettes, and hero compositions in Figma.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {DESIGNS.map((design, idx) => (
            <motion.div
              key={design.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.15 }}
              className="group rounded-3xl bg-[#ffffff] border border-[#e5dfd5] overflow-hidden shadow-sm hover:shadow-xl hover:border-[#ff5b13]/50 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Preview Window */}
              <div className="relative aspect-[16/10] w-full bg-[#1c1d1a] overflow-hidden p-3 sm:p-5 flex items-center justify-center">
                <div className="relative w-full h-full rounded-xl overflow-hidden shadow-2xl border border-white/10">
                  <Image
                    src={design.image}
                    alt={design.name}
                    fill
                    className="object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-[#111210]/90 text-[#ff5b13] border border-[#ff5b13]/30">
                    FIGMA
                  </span>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 sm:p-8 flex flex-col flex-grow justify-between gap-4">
                <div>
                  <span className="text-xs font-bold text-[#ff5b13] uppercase tracking-wider">
                    {design.label}
                  </span>
                  <h3 className="text-2xl font-black text-[#111210] mt-1 group-hover:text-[#ff5b13] transition-colors">
                    {design.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#5c5850] leading-relaxed">
                    {design.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#f0ece4] flex items-center justify-between">
                  <span className="text-xs text-[#736e65]">Community / Board Showcase</span>
                  <a
                    href={design.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#111210] text-[#faf7f2] hover:bg-[#ff5b13] hover:text-[#111210] text-xs font-bold tracking-wide transition-all shadow-sm"
                  >
                    <span>View in Figma</span>
                    <span>↗</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
