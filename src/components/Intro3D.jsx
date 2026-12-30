import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

// Easy tweaks: timing (ms) and mode ("portal" | "blinds" | "kinetic")
const DEFAULT_MODE = "portal";

const TIMING = {
  portal: { openAt: 1250, doneAt: 2350 },
  blinds: { openAt: 1100, doneAt: 2250 },
  kinetic: { openAt: 1300, doneAt: 2250 },
};

export default function Intro3D({ onComplete, mode = DEFAULT_MODE }) {
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    const t = TIMING[mode] || TIMING.portal;
    const openTimer = setTimeout(() => setOpening(true), t.openAt);
    const doneTimer = setTimeout(() => onComplete(), t.doneAt);

    return () => {
      clearTimeout(openTimer);
      clearTimeout(doneTimer);
    };
  }, [mode, onComplete]);

  // MODE 1: "portal" — Concentric Orbital Rings + Expanding Circular Iris Reveal
  if (mode === "portal") {
    return (
      <div
        className={`fixed inset-0 z-[100] overflow-hidden ${
          opening ? "pointer-events-none" : "pointer-events-auto"
        }`}
      >
        {/* SVG Obsidian Layer with Expanding Circular Cutout */}
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <mask id="portal-cutout-mask">
              <rect x="0" y="0" width="100" height="100" fill="white" />
              <motion.circle
                cx="50"
                cy="50"
                fill="black"
                initial={{ r: 0 }}
                animate={{ r: opening ? 85 : 0 }}
                transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
              />
            </mask>
          </defs>
          <rect
            x="0"
            y="0"
            width="100"
            height="100"
            fill="#06080f"
            mask="url(#portal-cutout-mask)"
          />
        </svg>

        {/* Ambient Subtle Top-Center Glow */}
        <motion.div
          animate={{ opacity: opening ? 0 : 0.7 }}
          transition={{ duration: 0.45 }}
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div className="w-[26rem] h-[26rem] rounded-full bg-cyan-500/10 blur-[110px]" />
        </motion.div>

        {/* Expanding Precision Rings + Monogram */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="relative flex items-center justify-center">
            {/* Outer Dashed Ring */}
            <motion.div
              initial={{ scale: 0.75, opacity: 0, rotate: 0 }}
              animate={
                opening
                  ? { scale: 4.5, opacity: 0, rotate: 90 }
                  : { scale: 1, opacity: 1, rotate: 180 }
              }
              transition={{ duration: opening ? 0.85 : 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="w-44 h-44 sm:w-52 sm:h-52 rounded-full border border-dashed border-white/25"
            />

            {/* Mid Silver/Cyan Accent Ring */}
            <motion.div
              initial={{ scale: 0.6, opacity: 0, rotate: 0 }}
              animate={
                opening
                  ? { scale: 3.8, opacity: 0, rotate: -120 }
                  : { scale: 1, opacity: 1, rotate: -90 }
              }
              transition={{ duration: opening ? 0.8 : 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="absolute w-32 h-32 sm:w-36 sm:h-36 rounded-full border-t-2 border-b border-cyan-400/80 shadow-[0_0_24px_rgba(34,211,238,0.2)]"
            />

            {/* Center DD Emblem */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={
                opening
                  ? { scale: 1.5, opacity: 0, filter: "blur(8px)" }
                  : { scale: 1, opacity: 1, filter: "blur(0px)" }
              }
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="absolute flex flex-col items-center justify-center text-center select-none"
            >
              <span className="text-3xl sm:text-4xl font-semibold tracking-tighter bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
                DD
              </span>
            </motion.div>
          </div>

          {/* Crisp Name Label */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={
              opening
                ? { opacity: 0, y: -14, filter: "blur(6px)" }
                : { opacity: 1, y: 0, filter: "blur(0px)" }
            }
            transition={{ duration: 0.45, delay: opening ? 0 : 0.15 }}
            className="mt-7 text-center select-none"
          >
            <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.38em] text-zinc-200">
              Daksh Dhyani
            </p>
            <p className="mt-1.5 text-[10px] uppercase tracking-[0.28em] text-cyan-400/80">
              AI • Data Science
            </p>
          </motion.div>
        </div>

        <button
          onClick={onComplete}
          className={`absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-[11px] uppercase tracking-[0.25em] text-zinc-500 hover:text-white transition-all ${
            opening ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          Skip →
        </button>
      </div>
    );
  }

  // MODE 2: "blinds" — Staggered Architectural Vertical Louvers
  if (mode === "blinds") {
    const panels = Array.from({ length: 6 });

    return (
      <div
        className={`fixed inset-0 z-[100] flex overflow-hidden ${
          opening ? "pointer-events-none" : "pointer-events-auto"
        }`}
      >
        {panels.map((_, idx) => (
          <motion.div
            key={idx}
            initial={{ y: "0%" }}
            animate={{ y: opening ? (idx % 2 === 0 ? "-100%" : "100%") : "0%" }}
            transition={{
              duration: 0.85,
              delay: opening ? idx * 0.065 : 0,
              ease: [0.77, 0, 0.175, 1],
            }}
            className="h-full flex-1 bg-[#080a0f] border-r border-white/[0.06] last:border-r-0"
          />
        ))}

        {/* Centered Typography Overlay */}
        <motion.div
          initial={{ opacity: 0, letterSpacing: "0.5em" }}
          animate={
            opening
              ? { opacity: 0, scale: 1.06, filter: "blur(6px)" }
              : { opacity: 1, letterSpacing: "0.22em", scale: 1 }
          }
          transition={{ duration: opening ? 0.35 : 0.65, ease: "easeOut" }}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-6 select-none"
        >
          <h1 className="text-2xl sm:text-5xl font-semibold uppercase text-white">
            Daksh Dhyani
          </h1>
          <div className="mt-4 w-24 h-[1px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
          <p className="mt-3 text-[10px] sm:text-xs uppercase tracking-[0.35em] text-zinc-400">
            Portfolio 2026
          </p>
        </motion.div>

        <button
          onClick={onComplete}
          className={`absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-[11px] uppercase tracking-[0.25em] text-zinc-500 hover:text-white transition-opacity ${
            opening ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          Skip →
        </button>
      </div>
    );
  }

  // MODE 3: "kinetic" — Minimalist Apple/Vercel Blur & Rise Curtain
  return (
    <motion.div
      initial={{ y: "0%" }}
      animate={{ y: opening ? "-100%" : "0%" }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#060608] text-white overflow-hidden"
    >
      {/* Subtle overhead spotlight */}
      <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[34rem] h-[18rem] rounded-full bg-white/[0.07] blur-[100px]" />

      <div className="overflow-hidden px-4">
        <motion.h1
          initial={{ y: "105%", opacity: 0 }}
          animate={{ y: opening ? "-100%" : "0%", opacity: opening ? 0 : 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tight bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-transparent select-none"
        >
          Daksh Dhyani
        </motion.h1>
      </div>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: opening ? 0 : 1, y: opening ? -8 : 0 }}
        transition={{ duration: 0.5, delay: opening ? 0 : 0.25 }}
        className="mt-3 text-xs sm:text-sm tracking-[0.22em] uppercase text-zinc-400 select-none"
      >
        AI Engineer • Data Science • Builder
      </motion.p>

      {/* Hairline progress beam */}
      <div className="mt-8 w-40 h-[1.5px] bg-white/10 overflow-hidden rounded-full">
        <motion.div
          initial={{ x: "-100%" }}
          animate={{ x: "0%" }}
          transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
          className="w-full h-full bg-gradient-to-r from-zinc-500 via-white to-cyan-300"
        />
      </div>

      <button
        onClick={onComplete}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[11px] uppercase tracking-[0.25em] text-zinc-500 hover:text-white transition-colors"
      >
        Skip →
      </button>
    </motion.div>
  );
}