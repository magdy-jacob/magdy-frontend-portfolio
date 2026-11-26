"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { CAPABILITIES } from "../../data/portfolio-data";
import SpotlightCard from "../3d/SpotlightCard";
import FolderServices from "../3d/FolderServices";

export default function Capabilities() {
  return (
    <section className="py-16 sm:py-24 bg-[#faf7f2] border-t border-[#e5dfd5]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header (Inspired by Image 1) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#ff5b13] mb-3">
              <span>✦</span>
              <span>Our Capabilities & Services</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#111210] tracking-tight leading-tight">
              From concept to creation —{" "}
              <span className="text-[#ff5b13]">we do it all.</span>
            </h2>
          </div>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#111210] hover:text-[#ff5b13] transition-colors pb-1 border-b-2 border-[#111210] hover:border-[#ff5b13] self-start md:self-end"
          >
            <span>Learn About Our Workflow</span>
            <span>→</span>
          </Link>
        </div>

        {/* 3D Tactile Services Folder with Flap & Pickable Sheets */}
        <div className="mb-14">
          <FolderServices />
        </div>

        {/* 4-Card Grid Inspired by "Mr. L Production" */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CAPABILITIES.map((cap, idx) => (
            <motion.div
              key={cap.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="h-full"
            >
              <SpotlightCard
                className="h-full shadow-sm hover:shadow-xl hover:border-[#ff5b13]/50 transition-all duration-300"
                spotlightColor="rgba(255, 91, 19, 0.22)"
              >
                <div className="group relative flex flex-col justify-between p-7 h-full">
                  <div>
                    {/* Top Number & Decorative Icon */}
                    <div className="flex items-center justify-between mb-8">
                      <span className="text-2xl font-black text-[#ff5b13] font-mono">
                        {cap.number}
                      </span>
                      <div className="w-9 h-9 rounded-full bg-[#111210]/5 flex items-center justify-center text-[#111210] group-hover:bg-[#ff5b13] group-hover:text-[#111210] transition-colors">
                        <svg
                          className="w-4 h-4 -rotate-45"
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
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-[#111210] mb-3 group-hover:text-[#ff5b13] transition-colors leading-snug">
                      {cap.title}
                    </h3>

                    <p className="text-xs text-[#5c5850] leading-relaxed mb-6">
                      {cap.description}
                    </p>
                  </div>

                  {/* Highlights Pill List */}
                  <div className="pt-4 border-t border-[#f0ece4] space-y-1.5">
                    {cap.details.map((detail, dIdx) => (
                      <div
                        key={dIdx}
                        className="flex items-center gap-2 text-[11px] font-medium text-[#736e65]"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#ff5b13]/70"></span>
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
