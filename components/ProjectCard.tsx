"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Project } from "../data/portfolio-data";
import Card3DTilt from "./3d/Card3DTilt";
import MagneticButton from "./3d/MagneticButton";

interface ProjectCardProps {
  project: Project;
  onSelect?: (project: Project) => void;
}

export default function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const [detailsOpen, setDetailsOpen] = useState(false);

  return (
    <Card3DTilt intensity={8} glareOpacity={0.16} className="h-full">
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.4 }}
        className="group relative flex flex-col justify-between rounded-3xl bg-[#ffffff] border border-[#e5dfd5] overflow-hidden shadow-sm hover:shadow-xl hover:border-[#ff5b13]/50 transition-all duration-300 h-full"
      >
        {/* Card Image Area */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#181916]">
          <Image
            src={project.image}
            alt={project.alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />

          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-40 group-hover:opacity-20 transition-opacity" />

          {/* Category Pill Tag */}
          <div className="absolute top-4 left-4 z-10">
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-[#111210]/80 text-[#faf7f2] backdrop-blur-md border border-white/10 shadow-sm">
              {project.category}
            </span>
          </div>

          {/* Status indicator if present */}
          {project.status && (
            <div className="absolute top-4 right-4 z-10">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#ff5b13] text-[#111210] shadow-sm">
                {project.status}
              </span>
            </div>
          )}

          {/* Circular Action Arrow Button with Magnetic Pull */}
          <div className="absolute bottom-4 right-4 z-10">
            <MagneticButton intensity={0.35}>
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`Visit ${project.name} live website`}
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

      {/* Card Content Body */}
      <div className="p-6 flex flex-col flex-grow justify-between gap-4">
        <div>
          <div className="flex items-center justify-between text-xs text-[#8a857b] font-mono mb-1">
            <span>#{project.number}</span>
            <span>{project.stack.split("·")[0]?.trim() || "Frontend"}</span>
          </div>

          <h3 className="text-xl font-bold text-[#111210] group-hover:text-[#ff5b13] transition-colors">
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 focus:outline-none"
            >
              <span>{project.name}</span>
            </a>
          </h3>

          <p className="mt-2 text-sm text-[#5c5850] leading-relaxed line-clamp-2">
            {project.summary}
          </p>
        </div>

        {/* Tech Stack Chips */}
        {project.stack && (
          <div className="flex flex-wrap gap-1.5 pt-2">
            {project.stack.split("·").map((tech, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded-lg text-[10px] font-semibold bg-[#faf7f2] text-[#423e37] border border-[#e5dfd5]"
              >
                {tech.trim()}
              </span>
            ))}
          </div>
        )}

        {/* Role & Transparency Drawer */}
        <div className="pt-3 border-t border-[#f0ece4]">
          <button
            onClick={() => setDetailsOpen(!detailsOpen)}
            className="w-full flex items-center justify-between text-xs font-semibold text-[#736e65] hover:text-[#111210] transition-colors py-1 focus:outline-none"
          >
            <span>Role & Implementation Details</span>
            <span
              className={`transform transition-transform text-[#ff5b13] font-bold text-sm ${
                detailsOpen ? "rotate-45" : ""
              }`}
            >
              +
            </span>
          </button>

          {detailsOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-2 text-xs space-y-2 text-[#5c5850] bg-[#faf7f2] p-3 rounded-xl border border-[#e5dfd5]"
            >
              <p>
                <strong className="text-[#111210]">Role:</strong> {project.role}
              </p>
              {project.note && (
                <p className="text-[#8a857b] italic border-t border-[#e5dfd5] pt-1 mt-1">
                  <strong>Scope note:</strong> {project.note}
                </p>
              )}
            </motion.div>
          )}
        </div>

        {/* Card Footer Actions */}
        <div className="pt-2 flex items-center justify-between gap-3 text-xs">
          <a
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-bold text-[#ff5b13] hover:text-[#d94500] transition-colors"
          >
            <span>Live Project</span>
            <span className="text-sm">↗</span>
          </a>

          {onSelect && (
            <button
              onClick={() => onSelect(project)}
              className="text-[#736e65] hover:text-[#111210] font-medium transition-colors"
            >
              Quick Preview
            </button>
          )}
        </div>
      </div>
      </motion.article>
    </Card3DTilt>
  );
}
