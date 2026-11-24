"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import ProjectCard from "../ProjectCard";
import { PROJECTS, DESIGNS, Project } from "../../data/portfolio-data";
import Image from "next/image";

export default function ProjectsGallery() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Extract unique categories
  const categories = useMemo(() => {
    const set = new Set<string>();
    PROJECTS.forEach((p) => set.add(p.category));
    return ["All", ...Array.from(set)];
  }, []);

  // Filter projects based on category and search query
  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        project.name.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        project.stack.toLowerCase().includes(q) ||
        project.role.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="space-y-12">
      {/* Search and Category Filter Controls (Image 2 style) */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#ffffff] border border-[#e5dfd5] shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-[#111210]">Explore Project Archive</h2>
            <p className="text-xs text-[#736e65] mt-0.5">
              Filter by industry category or search by tech stack (Next.js, React, TypeScript...)
            </p>
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by stack or title..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full text-xs bg-[#faf7f2] border border-[#e5dfd5] text-[#111210] placeholder-[#8a857b] focus:outline-none focus:border-[#ff5b13] focus:bg-white transition-all"
            />
            <svg
              className="w-4 h-4 text-[#8a857b] absolute left-3.5 top-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-2.5 text-xs text-[#8a857b] hover:text-[#111210]"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-[#f0ece4]">
          {categories.map((cat) => {
            const count =
              cat === "All"
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.category === cat).length;
            const isActive = selectedCategory === cat;

            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all ${
                  isActive
                    ? "bg-[#ff5b13] text-[#111210] shadow-md font-bold scale-[1.02]"
                    : "bg-[#faf7f2] text-[#5c5850] hover:bg-[#e5dfd5] border border-[#e5dfd5]"
                }`}
              >
                <span>{cat}</span>
                <span className={`ml-1.5 text-[10px] ${isActive ? "text-[#111210]" : "text-[#8a857b]"}`}>
                  ({count})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Header Count */}
      <div className="flex items-center justify-between text-xs text-[#736e65] px-1 font-mono">
        <span>
          SHOWING <strong>{filteredProjects.length}</strong> OF {PROJECTS.length} PROJECTS
        </span>
        {selectedCategory !== "All" && (
          <button
            onClick={() => setSelectedCategory("All")}
            className="text-[#ff5b13] hover:underline"
          >
            Clear category filter
          </button>
        )}
      </div>

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="p-16 rounded-3xl bg-white border border-[#e5dfd5] text-center space-y-3">
          <div className="text-3xl">🔍</div>
          <h3 className="text-lg font-bold text-[#111210]">No projects found</h3>
          <p className="text-xs text-[#736e65] max-w-sm mx-auto">
            No projects matched &ldquo;{searchQuery}&rdquo;. Try another keyword like Next.js, React, or JavaScript.
          </p>
          <button
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("All");
            }}
            className="mt-2 px-5 py-2 rounded-full bg-[#111210] text-[#faf7f2] text-xs font-bold"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Figma Concept Studies Subsection */}
      <div className="mt-20 pt-16 border-t border-[#e5dfd5]">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#ff5b13] mb-2">
            <span>✦</span>
            <span>Design Studio Explorations</span>
          </div>
          <h2 className="text-3xl font-extrabold text-[#111210]">
            Figma UI/UX Prototypes
          </h2>
          <p className="text-xs text-[#736e65] mt-1">
            Visual concept design and brand direction experiments created in Figma.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {DESIGNS.map((design) => (
            <div
              key={design.id}
              className="rounded-3xl bg-white border border-[#e5dfd5] overflow-hidden p-6 sm:p-7 shadow-sm hover:shadow-lg transition-all"
            >
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#181916] mb-5">
                <Image
                  src={design.image}
                  alt={design.name}
                  fill
                  className="object-contain"
                />
              </div>
              <span className="text-[11px] font-bold text-[#ff5b13] uppercase tracking-wider">
                {design.label}
              </span>
              <h3 className="text-xl font-bold text-[#111210] mt-1">
                {design.name}
              </h3>
              <p className="text-xs text-[#5c5850] mt-2 leading-relaxed">
                {design.summary}
              </p>
              <div className="mt-5 pt-4 border-t border-[#f0ece4] flex justify-end">
                <a
                  href={design.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#ff5b13] text-[#111210] text-xs font-bold hover:bg-[#ff7438] transition-all"
                >
                  <span>Open in Figma</span>
                  <span>↗</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
