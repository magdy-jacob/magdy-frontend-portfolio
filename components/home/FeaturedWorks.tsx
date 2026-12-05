"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import ProjectCard from "../ProjectCard";
import { PROJECTS } from "../../data/portfolio-data";

export default function FeaturedWorks() {
  // Select 4 distinct high-quality featured projects
  const featured = PROJECTS.slice(0, 4);

  return (
    <section className="py-16 sm:py-24 bg-[#faf7f2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header (Inspired by Image 1) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#ff5b13] mb-3">
              <span>✦</span>
              <span>Selected Works & Websites</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#111210] tracking-tight leading-tight">
              Ideas We&apos;ve <span className="text-[#ff5b13]">Brought to Life.</span>
            </h2>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#111210] text-[#faf7f2] hover:bg-[#ff5b13] hover:text-[#111210] text-xs font-bold tracking-wide transition-all shadow-md self-start md:self-end"
          >
            <span>Explore All {PROJECTS.length} Projects</span>
            <span>→</span>
          </Link>
        </div>

        {/* Featured Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* Bottom Callout banner leading to all projects */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14 p-6 sm:p-8 rounded-3xl bg-[#ffffff] border border-[#e5dfd5] flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm"
        >
          <div>
            <h3 className="text-lg font-bold text-[#111210]">
              Looking for a specific category or technology?
            </h3>
            <p className="text-xs sm:text-sm text-[#736e65] mt-1">
              Browse Client Websites, Application Demos, Creative Portfolios, and Frontend Showcases.
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#ff5b13] text-[#111210] font-bold text-xs tracking-wider uppercase hover:bg-[#ff7438] transition-all hover:shadow-lg whitespace-nowrap"
          >
            <span>Filter Projects Gallery</span>
            <span>→</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
