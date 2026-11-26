"use client";

import React, { useEffect, useState, useRef } from "react";

interface DecryptedTextProps {
  text: string;
  speed?: number;
  maxIterations?: number;
  sequential?: boolean;
  revealDirection?: "start" | "end" | "center";
  useOriginalCharsOnly?: boolean;
  characters?: string;
  className?: string;
  parentClassName?: string;
  encryptedClassName?: string;
  animateOn?: "view" | "hover";
}

export default function DecryptedText({
  text,
  speed = 40,
  maxIterations = 10,
  sequential = true,
  revealDirection = "start",
  useOriginalCharsOnly = false,
  characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=",
  className = "",
  parentClassName = "",
  encryptedClassName = "text-[#ff5b13] opacity-80",
  animateOn = "view",
}: DecryptedTextProps) {
  const [displayText, setDisplayText] = useState<string>(text);
  const [isHovering, setIsHovering] = useState<boolean>(false);
  const [isScrambling, setIsScrambling] = useState<boolean>(false);
  const [hasAnimated, setHasAnimated] = useState<boolean>(false);
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    let currentIteration = 0;

    const getNextChar = (char: string) => {
      if (char === " ") return " ";
      if (useOriginalCharsOnly) {
        const available = text.replace(/\s/g, "");
        return available[Math.floor(Math.random() * available.length)];
      }
      return characters[Math.floor(Math.random() * characters.length)];
    };

    const scramble = () => {
      setIsScrambling(true);
      interval = setInterval(() => {
        setDisplayText((prev) => {
          const result = text.split("").map((targetChar, index) => {
            if (targetChar === " ") return " ";
            const progress = currentIteration / maxIterations;

            let shouldReveal = false;
            if (sequential) {
              if (revealDirection === "start") {
                shouldReveal = index / text.length < progress;
              } else if (revealDirection === "end") {
                shouldReveal = (text.length - 1 - index) / text.length < progress;
              } else {
                const center = text.length / 2;
                shouldReveal = Math.abs(index - center) / center < progress;
              }
            } else {
              shouldReveal = Math.random() < progress;
            }

            return shouldReveal ? targetChar : getNextChar(targetChar);
          });

          return result.join("");
        });

        currentIteration++;
        if (currentIteration > maxIterations) {
          clearInterval(interval);
          setDisplayText(text);
          setIsScrambling(false);
          setHasAnimated(true);
        }
      }, speed);
    };

    if (animateOn === "view" && !hasAnimated) {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            scramble();
            observer.disconnect();
          }
        },
        { threshold: 0.1 }
      );

      if (containerRef.current) {
        observer.observe(containerRef.current);
      }

      return () => {
        clearInterval(interval);
        observer.disconnect();
      };
    }

    if (animateOn === "hover" && isHovering && !isScrambling) {
      scramble();
    }

    return () => clearInterval(interval);
  }, [
    text,
    speed,
    maxIterations,
    sequential,
    revealDirection,
    useOriginalCharsOnly,
    characters,
    animateOn,
    isHovering,
    hasAnimated,
  ]);

  return (
    <span
      ref={containerRef}
      onMouseEnter={() => animateOn === "hover" && setIsHovering(true)}
      onMouseLeave={() => animateOn === "hover" && setIsHovering(false)}
      className={`inline-block ${parentClassName}`}
    >
      <span className={className}>
        {displayText.split("").map((char, index) => {
          const isOriginal = char === text[index];
          return (
            <span
              key={index}
              className={isOriginal ? "" : encryptedClassName}
            >
              {char}
            </span>
          );
        })}
      </span>
    </span>
  );
}
