"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

interface ScrollStackItemProps {
  index: number;
  total: number;
  title: string;
  subtitle: string;
  tag: string;
  period?: string;
  content: React.ReactNode;
  accentColor?: string;
}

function ScrollStackCard({
  index,
  total,
  title,
  subtitle,
  tag,
  period,
  content,
  accentColor = "#ff5b13",
}: ScrollStackItemProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "start start"],
  });

  // Calculate dynamic sticky offset so each card stops slightly lower than the previous one
  const topOffset = 100 + index * 24;

  return (
    <div
      ref={cardRef}
      className="sticky w-full mb-12 sm:mb-16 last:mb-0"
      style={{ top: `${topOffset}px` }}
    >
      <motion.div
        className="relative w-full rounded-3xl bg-[#181916] border border-white/10 shadow-[0_25px_50px_rgba(0,0,0,0.5)] p-6 sm:p-10 text-[#faf7f2] overflow-hidden backdrop-blur-xl"
        style={{
          transformOrigin: "top center",
        }}
      >
        {/* Ambient Top Rim Glow */}
        <div
          className="pointer-events-none absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#ff5b13] to-transparent opacity-80"
        />

        {/* Card Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#ff5b13] text-[#111210] font-mono font-bold text-xs">
              0{index + 1}
            </span>
            <div>
              <span className="text-[11px] font-mono text-[#ff5b13] uppercase tracking-wider font-bold">
                {tag}
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-white mt-0.5">
                {title}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono text-[#a39e94]">
            {period && <span>{period}</span>}
            <span className="text-[#ff5b13]">✦</span>
            <span>CARD {index + 1} OF {total}</span>
          </div>
        </div>

        {/* Card Body */}
        <div className="pt-6">{content}</div>
      </motion.div>
    </div>
  );
}

interface ScrollStackProps {
  items: {
    title: string;
    subtitle: string;
    tag: string;
    period?: string;
    content: React.ReactNode;
  }[];
}

export default function ScrollStack({ items }: ScrollStackProps) {
  return (
    <div className="relative w-full py-8">
      {items.map((item, idx) => (
        <ScrollStackCard
          key={idx}
          index={idx}
          total={items.length}
          title={item.title}
          subtitle={item.subtitle}
          tag={item.tag}
          period={item.period}
          content={item.content}
        />
      ))}
    </div>
  );
}
