"use client";

import React from "react";
import Link from "next/link";
import { DEVELOPER_INFO } from "../data/portfolio-data";

export default function Footer() {
  return (
    <footer className="mt-20 sm:mt-28 border-t border-[#e5dfd5]/80 bg-[#faf7f2]">
      {/* High-Impact CTA Banner (Inspired by Image 1) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -translate-y-8 sm:-translate-y-12">
        <div className="relative overflow-hidden rounded-3xl bg-[#111210] p-8 sm:p-12 lg:p-16 text-[#faf7f2] shadow-2xl border border-white/10">
          {/* Subtle Ambient Radial Orange Glows */}
          <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#ff5b13]/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#ff5b13]/10 blur-3xl" />

          {/* Grid Background Effect */}
          <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-30" />

          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[#ff5b13] text-xs font-semibold tracking-wider uppercase mb-4">
                <span>✦</span>
                <span>Ready to collaborate</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
                Let&apos;s Create Something{" "}
                <span className="text-[#ff5b13] text-glow">Extraordinary</span> Together.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#a39e94] max-w-xl leading-relaxed">
                Have a project in mind or looking for a dedicated frontend developer? Let&apos;s turn your visual concepts into reality.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#ff5b13] text-[#111210] font-bold text-sm tracking-wide transition-all duration-300 hover:bg-[#ff7438] hover:shadow-xl hover:shadow-[#ff5b13]/30 hover:-translate-y-1 active:translate-y-0"
              >
                <span>Get in Touch</span>
                <span className="text-base transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
              <a
                href={DEVELOPER_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white/10 hover:bg-white/15 text-[#faf7f2] font-semibold text-sm border border-white/15 transition-all hover:-translate-y-1"
              >
                <span>GitHub Profile</span>
                <span className="text-xs">↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 pt-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-[#e5dfd5]">
          {/* Brand info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-9 h-9 rounded-full bg-[#111210] text-[#faf7f2] font-bold text-sm">
                MJ
              </div>
              <span className="font-extrabold text-base tracking-tight text-[#111210]">
                MAGDY JACOB
              </span>
            </div>
            <p className="text-sm text-[#736e65] max-w-md leading-relaxed">
              Frontend Developer based in Alexandria, Egypt. Crafting responsive web applications, interactive design systems, and enterprise interfaces with React, Next.js, and modern CSS.
            </p>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#111210] bg-[#111210]/5 px-3 py-1.5 rounded-full border border-[#111210]/10">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span>Based in Alexandria, Egypt (UTC+2)</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-xs font-bold text-[#111210] uppercase tracking-wider mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-[#736e65] hover:text-[#ff5b13] transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="text-[#736e65] hover:text-[#ff5b13] transition-colors"
                >
                  All Projects (17+)
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-[#736e65] hover:text-[#ff5b13] transition-colors"
                >
                  About & Experience
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-[#736e65] hover:text-[#ff5b13] transition-colors"
                >
                  Contact & Inquiries
                </Link>
              </li>
            </ul>
          </div>

          {/* Links & Socials */}
          <div>
            <h4 className="text-xs font-bold text-[#111210] uppercase tracking-wider mb-4">
              Connect
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={DEVELOPER_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#736e65] hover:text-[#ff5b13] transition-colors inline-flex items-center gap-1.5"
                >
                  <span>GitHub</span>
                  <span className="text-xs text-gray-400">↗</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#736e65] hover:text-[#ff5b13] transition-colors inline-flex items-center gap-1.5"
                >
                  <span>LinkedIn</span>
                  <span className="text-xs text-gray-400">↗</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:magdyjacob.dev@gmail.com"
                  className="text-[#736e65] hover:text-[#ff5b13] transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Email Developer</span>
                  <span className="text-xs text-gray-400">✉</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer & Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#8a857b]">
          <p>
            © {new Date().getFullYear()} Magdy Jacob. Crafted with Next.js, Tailwind CSS & Framer Motion.
          </p>
          <p className="text-center md:text-right max-w-xl">
            Project media and brand assets belong to their respective owners. Code contributions and frontend architecture represent authentic client & showcase work.
          </p>
        </div>
      </div>
    </footer>
  );
}
