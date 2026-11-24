"use client";

import React from "react";
import { motion } from "motion/react";
import { TEAM_PROJECT } from "../../data/portfolio-data";

export default function TeamProject() {
  return (
    <section className="py-16 sm:py-24 bg-[#111210] text-[#faf7f2] relative overflow-hidden">
      {/* Background Orbs & Ambient Orange Gradients */}
      <div className="pointer-events-none absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-[#ff5b13]/15 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Team Glyph & Title */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-[#ff5b13] text-xs font-semibold uppercase tracking-wider mb-4 border border-white/10">
              <span>✦</span>
              <span>Collaborative Engineering</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Shared effort.
              <br />
              <span className="text-[#ff5b13]">Real teamwork.</span>
            </h2>

            <p className="mt-4 text-sm text-[#a39e94] leading-relaxed max-w-md">
              Working with cross-functional teams: UI/UX designers, backend developers, and product stakeholders on production-grade features.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-[#ff5b13] text-[#111210] font-black text-2xl -rotate-6 shadow-xl">
                &lt;T/&gt;
              </div>
              <div>
                <span className="block text-sm font-bold text-white">Space Tech Team</span>
                <span className="text-xs text-[#a39e94]">Bilingual Learning Platform</span>
              </div>
            </div>
          </div>

          {/* Right Column: TechTrack Details Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 rounded-3xl bg-[#181916] border border-white/10 p-7 sm:p-9 shadow-2xl relative"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
              <div>
                <span className="text-xs font-mono text-[#ff5b13] uppercase tracking-wider">
                  {TEAM_PROJECT.period}
                </span>
                <h3 className="text-2xl font-black text-white mt-0.5">
                  {TEAM_PROJECT.title}
                </h3>
              </div>
              <a
                href={TEAM_PROJECT.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ff5b13] text-[#111210] font-bold text-xs hover:bg-[#ff7438] transition-colors"
              >
                <span>GitHub Repository</span>
                <span>↗</span>
              </a>
            </div>

            <p className="mt-4 text-sm text-[#d5cfc5] leading-relaxed">
              {TEAM_PROJECT.description}
            </p>

            {/* Feature Highlights */}
            <div className="mt-6 space-y-2.5">
              {TEAM_PROJECT.highlights.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-[#a39e94]">
                  <span className="text-[#ff5b13] font-bold text-sm">✔</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Tech Stack Chips */}
            <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap gap-2 text-[11px] font-mono text-[#faf7f2]/80">
              {TEAM_PROJECT.stack.split("·").map((st, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10"
                >
                  {st.trim()}
                </span>
              ))}
            </div>

            {/* Note on Transparency */}
            <p className="mt-4 text-[11px] text-[#736e65] italic">
              Note: {TEAM_PROJECT.note}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
