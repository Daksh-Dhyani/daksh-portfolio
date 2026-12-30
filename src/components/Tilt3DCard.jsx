import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Intro3D({ onComplete, mode = "side" }) {
  // mode: "side" (split doors) | "flower" (blooming petals)
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    const openTimer = setTimeout(() => setOpening(true), 1200);
    const doneTimer = setTimeout(() => onComplete(), 2300);
    return () => {
      clearTimeout(openTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  if (mode === "flower") {
    const petals = Array.from({ length: 8 }, (_, i) => i * 45);

    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden pointer-events-auto">
        {/* Background fade */}
        <motion.div
          animate={{ opacity: opening ? 0 : 1 }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
          className="absolute inset-0 bg-[#050816]"
        />

        {/* 8 Blooming Geometric Petals */}
        <div className="relative flex items-center justify-center">
          {petals.map((deg, idx) => (
            <motion.div
              key={idx}
              initial={{ rotate: deg, scale: 0.2, opacity: 0 }}
              animate={
                opening
                  ? {
                      rotate: deg + 45,
                      scale: 3.2,
                      opacity: 0,
                      y: -120,
                    }
                  : {
                      rotate: deg,
                      scale: 1,
                      opacity: 0.9,
                    }
              }
              transition={{
                duration: opening ? 1.0 : 0.8,
                delay: opening ? idx * 0.03 : idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ transformOrigin: "50% 100%" }}
              className="absolute -top-28 w-24 h-36 rounded-t-full rounded-b-[40%] border border-cyan-400/50 bg-gradient-to-t from-indigo-600/35 via-cyan-500/20 to-transparent backdrop-blur-md shadow-[0_0_25px_rgba(34,211,238,0.2)]"
            />
          ))}

          {/* Center Core Text */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={
              opening
                ? { opacity: 0, scale: 1.4, filter: "blur(8px)" }
                : { opacity: 1, scale: 1 }
            }
            transition={{ duration: 0.6 }}
            className="relative z-10 text-center"
          >
            <p className="text-[10px] uppercase tracking-[0.35em] text-cyan-400">
              Welcome
            </p>
            <h1 className="mt-1 text-2xl sm:text-4xl font-semibold tracking-tight bg-gradient-to-r from-cyan-300 via-white to-indigo-300 bg-clip-text text-transparent">
              DAKSH DHYANI
            </h1>
          </motion.div>
        </div>

        <button
          onClick={onComplete}
          className="absolute bottom-8 z-20 text-[11px] uppercase tracking-widest text-slate-400 hover:text-cyan-300 transition-colors"
        >
          Skip →
        </button>
      </div>
    );
  }

  // DEFAULT: "side" — Luxury Split-Door Opening
  return (
    <div className="fixed inset-0 z-[100] flex overflow-hidden pointer-events-auto">
      {/* Left Door */}
      <motion.div
        initial={{ x: 0 }}
        animate={{ x: opening ? "-100%" : 0 }}
        transition={{ duration: 1.0, ease: [0.77, 0, 0.175, 1] }}
        className="relative w-1/2 h-full bg-[#060a17] border-r border-cyan-400/40 flex items-center justify-end pr-4 sm:pr-8 shadow-[10px_0_40px_rgba(34,211,238,0.15)]"
      >
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: opening ? 0 : 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl sm:text-6xl font-semibold tracking-tight text-white"
        >
          DAKSH
        </motion.span>
      </motion.div>

      {/* Right Door */}
      <motion.div
        initial={{ x: 0 }}
        animate={{ x: opening ? "100%" : 0 }}
        transition={{ duration: 1.0, ease: [0.77, 0, 0.175, 1] }}
        className="relative w-1/2 h-full bg-[#060a17] border-l border-cyan-400/40 flex items-center justify-start pl-4 sm:pl-8 shadow-[-10px_0_40px_rgba(34,211,238,0.15)]"
      >
        <motion.span
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: opening ? 0 : 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl sm:text-6xl font-semibold tracking-tight bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent"
        >
          DHYANI
        </motion.span>
      </motion.div>

      {/* Center Glowing Laser Seam */}
      <motion.div
        initial={{ scaleY: 0, opacity: 1 }}
        animate={{ scaleY: opening ? 0 : 1, opacity: opening ? 0 : 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 w-[2px] h-full bg-gradient-to-b from-transparent via-cyan-400 to-transparent shadow-[0_0_20px_#22d3ee]"
      />

      <button
        onClick={onComplete}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-[11px] uppercase tracking-widest text-slate-500 hover:text-cyan-300 transition-colors"
      >
        Skip →
      </button>
    </div>
  );
}