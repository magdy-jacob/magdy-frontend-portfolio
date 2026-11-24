"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { DEVELOPER_INFO } from "../../data/portfolio-data";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 sm:pt-14 sm:pb-24">
      {/* Background Subtle Gradient Glow */}
      <div className="pointer-events-none absolute -top-40 right-1/4 w-[500px] h-[500px] rounded-full bg-[#ff5b13]/10 blur-[120px]" />
      <div className="pointer-events-none absolute top-1/2 -left-32 w-[400px] h-[400px] rounded-full bg-[#ff5b13]/5 blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Typography & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Top Eyebrow */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#111210]/5 border border-[#111210]/10 mb-6">
              <span className="w-2 h-2 rounded-full bg-[#ff5b13] animate-pulse"></span>
              <span className="text-xs font-bold tracking-wider text-[#111210] uppercase">
                Creative Studio · Frontend Engineer
              </span>
            </div>

            {/* Main Headline (Inspired by "MAKE IDEAS MOVE.") */}
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight text-[#111210] leading-[0.92] uppercase">
              MAKE IDEAS{" "}
              <span className="relative inline-block text-[#ff5b13]">
                MOVE.
                {/* Underline glow accent */}
                <span className="absolute -bottom-2 left-0 right-0 h-1.5 bg-[#ff5b13]/30 rounded-full blur-[2px]" />
              </span>
            </h1>

            {/* Subtitle / Lede */}
            <p className="mt-6 text-base sm:text-lg text-[#5c5850] max-w-xl leading-relaxed">
              A creative frontend engineer turning bold concepts into
              high-performance, responsive digital experiences with Next.js,
              React, TypeScript, and fluid animations.
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/projects"
                className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#ff5b13] text-[#111210] font-bold text-sm tracking-wide transition-all duration-300 hover:bg-[#ff7438] hover:shadow-xl hover:shadow-[#ff5b13]/30 hover:-translate-y-1 active:translate-y-0"
              >
                <span>Explore Our Work</span>
                <svg
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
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
              </Link>

              <a
                href={DEVELOPER_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-3 px-6 py-4 rounded-full bg-white text-[#111210] font-semibold text-sm border border-[#e5dfd5] shadow-sm hover:border-[#111210] hover:shadow-md transition-all hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-center w-7 h-7 rounded-full bg-[#111210] text-white">
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                    />
                  </svg>
                </div>
                <span>GitHub Code</span>
              </a>
            </div>

            {/* Quick Metrics Ticker */}
            <div className="mt-10 pt-6 border-t border-[#e5dfd5] w-full flex items-center justify-between text-xs text-[#736e65]">
              <div>
                <strong className="block text-xl font-bold text-[#111210]">
                  17+
                </strong>
                <span>Live Projects</span>
              </div>
              <div className="h-8 w-px bg-[#e5dfd5]" />
              <div>
                <strong className="block text-xl font-bold text-[#111210]">
                  100%
                </strong>
                <span>Client & Code Focus</span>
              </div>
              <div className="h-8 w-px bg-[#e5dfd5]" />
            </div>
          </motion.div>

          {/* Right Column: Visual 3D Showcase (Mr. L Production Aesthetic) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            {/* Dark Studio Canvas */}
            <div className="relative aspect-[4/5] sm:aspect-square w-full rounded-[2.5rem] bg-[#111210] overflow-hidden p-6 shadow-2xl border border-white/10 isolation-isolate">
              {/* Background Geometric Grid */}
              <div className="absolute inset-0 bg-grid-dark opacity-40 pointer-events-none" />

              {/* Glowing Swirling Orange Ring / Orbit */}
              <div className="absolute -top-16 -left-16 w-96 h-96 rounded-full border-2 border-[#ff5b13]/50 -rotate-12 blur-[1px] animate-pulse-glow" />
              <div className="absolute top-1/4 -right-20 w-80 h-80 rounded-full border border-[#ff5b13]/40 rotate-45 shadow-[0_0_50px_rgba(255,91,19,0.3)]" />
              <div className="absolute top-1/2 left-1/3 w-64 h-64 rounded-full bg-[#ff5b13]/25 blur-3xl pointer-events-none" />

              {/* Top Bar inside Canvas */}
              <div className="relative z-20 flex items-center justify-between text-xs font-mono text-[#faf7f2]/80 pb-4 border-b border-white/10">
                <span className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ff5b13]"></span>
                  <span>STUDIO SHOWCASE</span>
                </span>
                <span className="text-[#ff5b13] font-bold">01 / 17</span>
              </div>

              {/* Rotating Asterisk Glyph in corner */}
              <div className="absolute top-6 right-6 text-3xl text-[#ff5b13] animate-spin-slow pointer-events-none z-20">
                ✳
              </div>

              {/* Floating Mockup Card 1: The NINTAI Method */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute top-16 left-6 right-12 z-10 rounded-2xl overflow-hidden shadow-2xl border border-white/15 bg-[#181916] transform -rotate-3 hover:rotate-0 transition-transform duration-300"
              >
                <div className="bg-[#1c1d1a] px-3 py-2 flex items-center justify-between border-b border-white/10 text-[10px] text-gray-300">
                  <span className="font-semibold text-white">
                    The NINTAI Method
                  </span>
                  <span className="text-[#ff5b13]">Next.js · TS</span>
                </div>
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/nintai.webp"
                    alt="NINTAI Fitness Website by Magdy Jacob"
                    fill
                    className="object-cover"
                  />
                </div>
              </motion.div>

              {/* Floating Mockup Card 2: Lovely Atelier */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
                className="absolute bottom-12 right-6 left-16 z-20 rounded-2xl overflow-hidden shadow-2xl border border-white/15 bg-[#181916] transform rotate-3 hover:rotate-0 transition-transform duration-300"
              >
                <div className="bg-[#1c1d1a] px-3 py-2 flex items-center justify-between border-b border-white/10 text-[10px] text-gray-300">
                  <span className="font-semibold text-white">
                    Lovely Atelier
                  </span>
                  <span className="text-[#ff5b13]">Supabase Demo</span>
                </div>
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/atelier.webp"
                    alt="Lovely Atelier Management Demo"
                    fill
                    className="object-cover"
                  />
                </div>
              </motion.div>

              {/* Bottom Code & Experience Badge */}
              <div className="absolute bottom-4 left-6 z-30 flex items-center gap-3 bg-[#111210]/95 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/15 shadow-xl text-[11px] text-white">
                <span className="text-[#ff5b13] font-bold">&lt;/&gt;</span>
                <span className="font-mono text-gray-300">
                  React · Next.js · Motion
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
