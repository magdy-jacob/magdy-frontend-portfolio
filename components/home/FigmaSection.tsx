"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { DESIGNS } from "../../data/portfolio-data";
import Card3DTilt from "../3d/Card3DTilt";
import MagneticButton from "../3d/MagneticButton";

export default function FigmaSection() {
  return (
    <section className="py-16 sm:py-24 bg-[#faf7f2] border-t border-[#e5dfd5]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#ff5b13] mb-3">
              <span>✦</span>
              <span>Visual Design & Wireframing</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#111210] tracking-tight leading-tight">
              Design Files & <span className="text-[#ff5b13]">Figma Studies.</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#736e65] max-w-md">
            UI layouts, wireframes, and concept design files exploring light/dark variants, design systems, and digital storefronts.
          </p>
        </div>

        {/* 4 Design Cards Grid (2x2) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {DESIGNS.map((design, idx) => (
            <Card3DTilt
              key={design.id}
              intensity={8}
              glareOpacity={0.16}
              className="h-full"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="group rounded-3xl bg-[#ffffff] border border-[#e5dfd5] overflow-hidden shadow-sm hover:shadow-xl hover:border-[#ff5b13]/50 transition-all duration-300 flex flex-col justify-between h-full"
              >
                {/* Preview Window with Circular Orange Arrow */}
                <div className="relative aspect-[16/10] w-full bg-[#1c1d1a] overflow-hidden p-3 sm:p-5 flex items-center justify-center">
                  <div className="relative w-full h-full rounded-xl overflow-hidden shadow-2xl border border-white/10">
                    <Image
                      src={design.image}
                      alt={design.name}
                      fill
                      className="object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Circular Orange Arrow Button with Magnetic Pull */}
                  <div className="absolute bottom-4 right-4 z-10">
                    <MagneticButton intensity={0.35}>
                      <a
                        href={design.url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${design.name} in Figma`}
                        className="flex items-center justify-center w-11 h-11 rounded-full bg-[#ff5b13] text-[#111210] font-bold shadow-lg transition-transform duration-300 hover:scale-110 hover:bg-[#ff7438]"
                      >
                        <svg
                          className="w-5 h-5 -rotate-45"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2.5}
                            d="M14 5l7 7m0 0l-7 7m7-7H3"
                          />
                        </svg>
                      </a>
                    </MagneticButton>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 sm:p-8 flex flex-col flex-grow justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-bold text-[#8a857b] uppercase tracking-wider">
                      {design.label}
                    </span>
                    <h3 className="text-2xl font-black text-[#111210] mt-1 group-hover:text-[#ff5b13] transition-colors">
                      <a
                        href={design.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 focus:outline-none"
                      >
                        <span>{design.name}</span>
                        <span className="text-sm">↗</span>
                      </a>
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#5c5850] leading-relaxed">
                      {design.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#f0ece4] flex items-center justify-between">
                    <a
                      href={design.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#736e65] hover:text-[#ff5b13] transition-colors"
                    >
                      <span>View design file</span>
                      <span className="text-xs">↗</span>
                    </a>

                    <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-[#111210]/5 text-[#736e65]">
                      FIGMA
                    </span>
                  </div>
                </div>
              </motion.div>
            </Card3DTilt>
          ))}
        </div>
      </div>
    </section>
  );
}
