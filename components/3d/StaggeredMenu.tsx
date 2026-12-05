"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, type Variants } from "motion/react";
import { DEVELOPER_INFO } from "../../data/portfolio-data";
import SpecularButton from "./SpecularButton";

interface StaggeredMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function StaggeredMenu({ isOpen, onClose }: StaggeredMenuProps) {
  const pathname = usePathname();

  // Prevent background scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const navLinks = [
    { href: "/", label: "Home", subtitle: "Studio & 3D Hero Experience", num: "01" },
    { href: "/projects", label: "Projects", subtitle: "18+ Live Works & 4 Figma Studies", num: "02" },
    { href: "/about", label: "About", subtitle: "Career, ENSERV, Education & Stack", num: "03" },
    { href: "/contact", label: "Contact", subtitle: "Direct Inquiry & Resend Mail", num: "04" },
  ];

  const backdropVariants: Variants = {
    closed: {
      opacity: 0,
      transition: { duration: 0.3, ease: "easeInOut" },
    },
    open: {
      opacity: 1,
      transition: { duration: 0.3, ease: "easeInOut" },
    },
  };

  const containerVariants: Variants = {
    closed: {
      x: "100%",
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30,
        staggerChildren: 0.05,
        staggerDirection: -1,
      },
    },
    open: {
      x: "0%",
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30,
        staggerChildren: 0.08,
        delayChildren: 0.15,
      },
    },
  };

  const itemVariants: Variants = {
    closed: { opacity: 0, x: 40, filter: "blur(4px)" },
    open: {
      opacity: 1,
      x: 0,
      filter: "blur(0px)",
      transition: { type: "spring", stiffness: 350, damping: 25 },
    },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          {/* Backdrop Dimmer */}
          <motion.div
            variants={backdropVariants}
            initial="closed"
            animate="open"
            exit="closed"
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-md"
          />

          {/* Menu Drawer Panel */}
          <motion.div
            variants={containerVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="relative w-full max-w-md h-full bg-[#111210] text-[#faf7f2] border-l border-white/10 shadow-2xl flex flex-col justify-between p-6 sm:p-10 z-10 overflow-y-auto"
          >
            {/* Top Bar with Brand & Close Button */}
            <div className="flex items-center justify-between pb-6 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#ff5b13] text-[#111210] flex items-center justify-center font-bold text-xs">
                  MJ
                </div>
                <span className="font-mono text-xs text-[#a39e94] tracking-wider uppercase">
                  STAGGERED NAVIGATION
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                aria-label="Close navigation menu"
              >
                ✕
              </button>
            </div>

            {/* Staggered Navigation Items List */}
            <div className="my-auto py-8 space-y-4">
              {navLinks.map((item) => {
                const isActive = pathname === item.href;

                return (
                  <motion.div key={item.href} variants={itemVariants}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className={`group flex items-center justify-between p-4 rounded-2xl transition-all duration-300 ${
                        isActive
                          ? "bg-white/10 text-white border border-white/15"
                          : "hover:bg-white/5 text-[#a39e94] hover:text-white"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <span className="font-mono text-xs font-bold text-[#ff5b13]">
                          {item.num}
                        </span>
                        <div>
                          <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white group-hover:text-[#ff5b13] transition-colors">
                            {item.label}
                          </h3>
                          <p className="text-[11px] text-[#736e65] font-mono mt-0.5">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>

                      <span className="text-lg text-[#ff5b13] transition-transform duration-300 group-hover:translate-x-1.5">
                        →
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            {/* Bottom Status & Quick Contact Actions */}
            <motion.div
              variants={itemVariants}
              className="pt-6 border-t border-white/10 space-y-4"
            >
              <div className="flex items-center justify-between text-xs font-mono text-[#a39e94]">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#ff5b13] animate-pulse"></span>
                  <span>OPEN FOR CONTRACT & FREELANCE</span>
                </span>
                <span>EG · 2026</span>
              </div>

              <div className="pt-2">
                <SpecularButton
                  href="/contact"
                  variant="orange"
                  size="md"
                  className="w-full"
                  onClick={onClose}
                >
                  <span>Start a Project</span>
                  <span>→</span>
                </SpecularButton>
              </div>

              <div className="flex items-center justify-between pt-2 text-xs font-mono text-[#736e65]">
                <a
                  href={DEVELOPER_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  GitHub ↗
                </a>
                <a
                  href={`mailto:${DEVELOPER_INFO.email}`}
                  className="hover:text-white transition-colors"
                >
                  Direct Email ↗
                </a>
                <a
                  href={`tel:${DEVELOPER_INFO.phone}`}
                  className="hover:text-white transition-colors"
                >
                  Direct Call ({DEVELOPER_INFO.phone}) ↗
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
