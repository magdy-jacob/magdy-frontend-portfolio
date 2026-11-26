"use client";

import React from "react";
import { motion } from "motion/react";

interface TechLogo {
  name: string;
  category: string;
  icon: React.ReactNode;
}

const TECH_LOGOS: TechLogo[] = [
  {
    name: "Next.js 16",
    category: "Framework",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 180 180" fill="currentColor">
        <mask height="180" id="mask-next" maskUnits="userSpaceOnUse" width="180" x="0" y="0" style={{ maskType: "alpha" }}>
          <circle cx="90" cy="90" fill="black" r="90" />
        </mask>
        <g mask="url(#mask-next)">
          <circle cx="90" cy="90" data-circle="true" fill="currentColor" r="90" />
          <path d="M149.508 157.438L69.147 54H54V125.97H66.1136V69.3836L139.999 164.845C143.333 162.614 146.509 160.134 149.508 157.438Z" fill="#111210" />
          <rect fill="#111210" height="72" width="12" x="115" y="54" />
        </g>
      </svg>
    ),
  },
  {
    name: "React 19",
    category: "Core Library",
    icon: (
      <svg className="w-6 h-6" viewBox="-11.5 -10.23174 23 20.46348" fill="currentColor">
        <circle cx="0" cy="0" r="2.05" fill="#ff5b13" />
        <g stroke="#ff5b13" strokeWidth="1" fill="none">
          <ellipse rx="11" ry="4.2" />
          <ellipse rx="11" ry="4.2" transform="rotate(60)" />
          <ellipse rx="11" ry="4.2" transform="rotate(120)" />
        </g>
      </svg>
    ),
  },
  {
    name: "TypeScript",
    category: "Language",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
        <rect width="24" height="24" rx="4" fill="#3178c6" />
        <path d="M11.5 13.5H9.2v5.7H7.7v-5.7H5.5V12h6v1.5zm3.8 2.3c.4.3.9.5 1.4.5.6 0 .9-.3.9-.6 0-.4-.3-.6-1-.8l-.8-.3c-1.2-.4-1.8-1.1-1.8-2 0-1.3 1-2.2 2.6-2.2.8 0 1.5.2 2.1.6l-.6 1.3c-.4-.3-.9-.5-1.5-.5-.6 0-.9.3-.9.6 0 .4.4.6 1.1.9l.7.3c1.3.4 1.9 1.1 1.9 2 0 1.4-1.1 2.3-2.8 2.3-.9 0-1.8-.3-2.4-.8l.6-1.3z" fill="#ffffff" />
      </svg>
    ),
  },
  {
    name: "Tailwind CSS",
    category: "Styling",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="#38bdf8">
        <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.336 6.182 14.975 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.336 13.382 8.975 12 6.001 12z" />
      </svg>
    ),
  },
  {
    name: "Three.js",
    category: "3D & WebGL",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.5 6.5l-8.5-5-8.5 5v11l8.5 5 8.5-5v-11zm-8.5-3.3l6.3 3.7-6.3 3.7-6.3-3.7 6.3-3.7zm-7 13.1v-7.4l6.5 3.8v7.4l-6.5-3.8zm8 3.8v-7.4l6.5-3.8v7.4l-6.5 3.8z" />
      </svg>
    ),
  },
  {
    name: "Framer Motion",
    category: "Animation",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="#ff5b13">
        <path d="M4 0h16v8h-8zM4 8h8l8 8H4zM4 16h8v8z" />
      </svg>
    ),
  },
  {
    name: "Figma",
    category: "UI/UX Design",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 38 57" fill="none">
        <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE" />
        <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83" />
        <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262" />
        <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E" />
        <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF" />
      </svg>
    ),
  },
  {
    name: "Node.js",
    category: "Runtime",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="#68a063">
        <path d="M12 2l9.5 5.5v11L12 24l-9.5-5.5v-11L12 2zm0 2.3L4.5 8.6v8.8L12 21.7l7.5-4.3V8.6L12 4.3z" />
      </svg>
    ),
  },
  {
    name: "Supabase",
    category: "Database & Auth",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="#3ecf8e">
        <path d="M21.362 9.354H12V.3a.3.3 0 00-.516-.207L.635 11.64a.7.7 0 00.493 1.192H10.5v9.868a.3.3 0 00.516.207l10.849-11.547a.7.7 0 00-.493-1.192z" />
      </svg>
    ),
  },
  {
    name: "Git & GitHub",
    category: "Version Control",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
];

interface LogoLoopProps {
  speed?: number; // duration in seconds
  direction?: "left" | "right";
  className?: string;
}

export default function LogoLoop({
  speed = 28,
  direction = "left",
  className = "",
}: LogoLoopProps) {
  const items = [...TECH_LOGOS, ...TECH_LOGOS];

  return (
    <div className={`relative w-full overflow-hidden py-10 bg-[#111210] border-y border-white/10 select-none ${className}`}>
      {/* Side Fade Gradients for smooth infinite entry/exit */}
      <div className="pointer-events-none absolute left-0 inset-y-0 w-24 bg-gradient-to-r from-[#111210] to-transparent z-10" />
      <div className="pointer-events-none absolute right-0 inset-y-0 w-24 bg-gradient-to-l from-[#111210] to-transparent z-10" />

      {/* Eyebrow Header */}
      <div className="text-center mb-6">
        <span className="text-[11px] font-mono tracking-widest text-[#a39e94] uppercase flex items-center justify-center gap-2">
          <span className="text-[#ff5b13]">✦</span>
          <span>PROGRAMMING ARSENAL & MODERN PRODUCTION STACK</span>
          <span className="text-[#ff5b13]">✦</span>
        </span>
      </div>

      {/* Infinite Logo Track */}
      <div className="flex overflow-x-hidden">
        <motion.div
          animate={{
            x: direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"],
          }}
          transition={{
            duration: speed,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex flex-nowrap items-center gap-6 whitespace-nowrap"
        >
          {items.map((tech, index) => (
            <div
              key={index}
              className="group flex items-center gap-3.5 px-6 py-3.5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#ff5b13]/60 hover:bg-white/10 hover:shadow-lg hover:shadow-[#ff5b13]/20 transition-all duration-300"
            >
              <div className="flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
                {tech.icon}
              </div>

              <div className="flex flex-col text-left">
                <span className="text-xs font-extrabold text-white group-hover:text-[#ff5b13] transition-colors">
                  {tech.name}
                </span>
                <span className="text-[10px] font-mono text-[#736e65]">
                  {tech.category}
                </span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
