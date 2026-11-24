"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { DEVELOPER_INFO } from "../data/portfolio-data";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/projects", label: "Projects" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "glass-panel bg-[#faf7f2]/90 shadow-sm border-b border-[#e5dfd5]/80 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo Brand */}
            <Link
              href="/"
              className="group flex items-center gap-3 text-decoration-none focus:outline-none"
            >
              <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-[#111210] text-[#faf7f2] font-bold text-lg transition-transform duration-300 group-hover:scale-105">
                <span>MJ</span>
                <span className="absolute -top-1 -right-1 text-[#ff5b13] text-sm animate-pulse">
                  ✳
                </span>
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-sm font-extrabold tracking-tight text-[#111210] group-hover:text-[#ff5b13] transition-colors">
                  {DEVELOPER_INFO.name.toUpperCase()}
                </span>
                <span className="text-[10px] tracking-wider text-[#736e65] font-medium">
                  FRONTEND DEVELOPER
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-1 bg-[#111210]/5 p-1.5 rounded-full border border-[#111210]/10 backdrop-blur-md">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative px-5 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 ${
                      isActive
                        ? "text-[#faf7f2] bg-[#111210] shadow-sm"
                        : "text-[#4a4740] hover:text-[#111210] hover:bg-[#111210]/5"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#ff5b13]" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right Action: Availability & CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 text-[11px] font-semibold">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>Available for work</span>
              </div>

              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#ff5b13] text-[#111210] text-xs font-bold tracking-wide transition-all duration-300 hover:bg-[#ff7438] hover:shadow-lg hover:shadow-[#ff5b13]/25 hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Get in Touch</span>
                <svg
                  className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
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
            </div>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-full bg-[#111210]/5 text-[#111210] border border-[#111210]/10 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {mobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16m-7 6h7"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-4 top-20 z-40 md:hidden glass-panel bg-[#faf7f2]/95 border border-[#111210]/15 rounded-3xl p-6 shadow-2xl backdrop-blur-xl"
          >
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-bold transition-all ${
                      isActive
                        ? "bg-[#111210] text-[#faf7f2]"
                        : "text-[#111210] hover:bg-[#111210]/5"
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive ? (
                      <span className="text-[#ff5b13]">●</span>
                    ) : (
                      <span className="text-gray-400">→</span>
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-5 pt-4 border-t border-[#111210]/10 flex flex-col gap-3">
              <div className="flex items-center justify-between px-2 text-xs text-[#736e65]">
                <span>Status:</span>
                <span className="font-semibold text-emerald-600 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  Available for hire
                </span>
              </div>
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-3 rounded-full bg-[#ff5b13] text-[#111210] font-bold text-sm shadow-md"
              >
                Get in Touch →
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
