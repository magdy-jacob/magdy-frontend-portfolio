"use client";

import React from "react";
import { motion } from "motion/react";
import { PROCESS_STEPS } from "../../data/portfolio-data";

export default function Process() {
  return (
    <section className="py-16 sm:py-24 bg-[#faf7f2] border-t border-[#e5dfd5]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Heading & Visual Orb (Image 1 aesthetic) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#ff5b13] mb-3">
                <span>✦</span>
                <span>Our Engineering Process</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-[#111210] tracking-tight leading-tight">
                A Simple Process.
                <br />
                <span className="text-[#ff5b13]">A Big Impact.</span>
              </h2>
              <p className="mt-4 text-sm text-[#5c5850] leading-relaxed max-w-md">
                Every project follows a disciplined approach designed to balance aesthetic innovation, accessibility, and clean maintainable code.
              </p>
            </div>

            {/* Glowing 3D Torus / Orb Decorative Widget */}
            <div className="relative mt-10 h-48 sm:h-56 w-full rounded-3xl bg-[#111210] overflow-hidden p-6 shadow-xl border border-white/10 flex items-center justify-center">
              <div className="absolute inset-0 bg-grid-dark opacity-30 pointer-events-none" />
              <div className="w-32 h-32 rounded-full border-4 border-[#ff5b13] shadow-[0_0_50px_rgba(255,91,19,0.5)] animate-spin-slow flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-[#ff5b13]/40 blur-md" />
              </div>
              <div className="absolute bottom-4 right-5 text-right font-mono text-[11px] text-[#faf7f2]/80">
                <span className="text-[#ff5b13] font-bold">NEXT.JS + TAILWIND</span>
                <p className="text-[9px] text-[#8a857b]">MEASURED & SHIPPED</p>
              </div>
            </div>
          </div>

          {/* Right Column: 3 Stepped Process Cards */}
          <div className="lg:col-span-7 space-y-4">
            {PROCESS_STEPS.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.15 }}
                className="group p-6 sm:p-7 rounded-3xl bg-[#ffffff] border border-[#e5dfd5] hover:border-[#ff5b13]/60 hover:shadow-lg transition-all duration-300 flex items-start gap-6"
              >
                <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-2xl bg-[#111210] text-[#ff5b13] font-black text-lg font-mono shadow-sm group-hover:scale-105 group-hover:bg-[#ff5b13] group-hover:text-[#111210] transition-all">
                  {step.number}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#111210] mb-2 group-hover:text-[#ff5b13] transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5c5850] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
