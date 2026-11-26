"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { DEVELOPER_INFO } from "../data/portfolio-data";
import MagneticButton from "./3d/MagneticButton";
import SpecularButton from "./3d/SpecularButton";
import StaggeredMenu from "./3d/StaggeredMenu";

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

            {/* Right Action: Availability & CTA with Specular Button */}
            <div className="hidden lg:flex items-center gap-4">
              <SpecularButton href="/contact" variant="orange" size="sm">
                <span>Get in Touch</span>
                <span className="text-sm">→</span>
              </SpecularButton>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-full bg-brand-dark/5 text-[#111210] border border-brand-dark/10 focus:outline-none"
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

      {/* Mobile Staggered Menu Navigation Drawer */}
      <StaggeredMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  );
}
