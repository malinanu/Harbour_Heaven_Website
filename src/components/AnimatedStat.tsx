"use client";

import React, { useEffect, useRef, useState } from "react";

interface AnimatedStatProps {
  value: string;
}

function parseStat(raw: string): {
  prefix: string;
  target: number;
  padLength: number;
  suffix: string;
} | null {
  const match = raw.match(/^([^0-9]*)(\d+)(.*)$/);
  if (!match) return null;
  const [, prefix, digits, suffix] = match;
  return {
    prefix,
    target: Number.parseInt(digits, 10),
    padLength: digits.startsWith("0") ? digits.length : 0,
    suffix,
  };
}

export function AnimatedStat({ value }: AnimatedStatProps) {
  const parsed = parseStat(value);
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !parsed) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            observer.unobserve(entry.target);

            const duration = 1100;
            const start = performance.now();

            const tick = (now: number) => {
              const progress = Math.min((now - start) / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              const current = Math.round(eased * parsed.target);
              const formatted = parsed.padLength
                ? String(current).padStart(parsed.padLength, "0")
                : String(current);
              setDisplay(`${parsed.prefix}${formatted}${parsed.suffix}`);

              if (progress < 1) {
                requestAnimationFrame(tick);
              } else {
                setDisplay(value);
              }
            };

            requestAnimationFrame(tick);
          }
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [parsed, value]);

  return <span ref={ref}>{display}</span>;
}
