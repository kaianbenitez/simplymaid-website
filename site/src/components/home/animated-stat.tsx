"use client";

import { useEffect, useRef, useState } from "react";

export function AnimatedStat({
  value,
  suffix = "",
  decimals = 0,
  label,
}: {
  value: number;
  suffix?: string;
  decimals?: number;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        if (reduceMotion) {
          setDisplay(value);
          return;
        }

        const duration = 1100;
        const start = performance.now();

        function tick(now: number) {
          const elapsed = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - elapsed, 3);
          setDisplay(value * eased);
          if (elapsed < 1) requestAnimationFrame(tick);
        }

        requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref}>
      <dt className="sr-only">{label}</dt>
      <dd className="font-display text-2xl text-ink tabular-nums">
        {display.toFixed(decimals)}
        {suffix}
      </dd>
      <dd className="text-slate">{label}</dd>
    </div>
  );
}
