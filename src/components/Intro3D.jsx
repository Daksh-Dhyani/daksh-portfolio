import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

// Easy tweaks: adjust timing (in ms) or colors here
const TIMING = {
  bloomDuration: 950,   // Time before petals burst & doors start opening
  totalDuration: 2400,  // Total intro length before unmounting
};

const THEME = {
  doorBg: "bg-[#06080f]", // Deep obsidian/charcoal
  seamGlow: "from-transparent via-cyan-300 to-transparent shadow-[0_0_24px_#67e8f9]",
  petalStyle:
    "border-white/30 bg-gradient-to-t from-slate-900/70 via-cyan-400/20 to-white/10 shadow-[0_0_20px_rgba(103,232,249,0.18)]",
  nameGradient: "from-white via-slate-200 to-cyan-300",
};

export default function Intro3D({ onComplete }) {
  const [stage, setStage] = useState("bloom"); // "bloom" -> "open"

  useEffect(() => {
    const openTimer = setTimeout(() => setStage("open"), TIMING.bloomDuration);
    const doneTimer = setTimeout(() => onComplete(), TIMING.totalDuration);

    return () => {
      clearTimeout(openTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  const isOpening = stage === "open";
  const petals = Array.from({ length: 8 }, (_, i) => i * 45);

  return (
    <div className="fixed inset-0 z-[100] flex overflow-hidden pointer-events-auto">
      {/* Left Sliding Door */}
      <motion.div
        initial={{ x: 0 }}
        animate={{ x: isOpening ? "-100%" : 0 }}
        transition={{ duration: 1.05, delay: 0.2, ease: [0.77, 0, 0.175, 1] }}
        className={`relative w-1/2 h-full ${THEME.doorBg} border-r border-white/15 flex items-center justify-end pr-4 sm:pr-10`}
      >
        <motion.span
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: isOpening ? 0 : 1, x: isOpening ? -40 : 0 }}
          transition={{ duration: 0.55 }}
          className="text-3xl sm:text-6xl font-semibold tracking-tight text-white select-none"
        >
          DAKSH
        </motion.span>
      </motion.div>

      {/* Right Sliding Door */}
      <motion.div
        initial={{ x: 0 }}
        animate={{ x: isOpening ? "100%" : 0 }}
        transition={{ duration: 1.05, delay: 0.2, ease: [0.77, 0, 0.175, 1] }}
        className={`relative w-1/2 h-full ${THEME.doorBg} border-l border-white/15 flex items-center justify-start pl-4 sm:pl-10`}
      >
        <motion.span
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: isOpening ? 0 : 1, x: isOpening ? 40 : 0 }}
          transition={{ duration: 0.55 }}
          className={`text-3xl sm:text-6xl font-semibold tracking-tight bg-gradient-to-r ${THEME.nameGradient} bg-clip-text text-transparent select-none`}
        >
          DHYANI
        </motion.span>
      </motion.div>

      {/* Center Blooming Flower Overlay */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        {petals.map((deg, idx) => (
          <motion.div
            key={idx}
            initial={{ rotate: deg - 30, scale: 0.15, opacity: 0 }}
            animate={
              isOpening
                ? { rotate: deg + 40, scale: 2.6, opacity: 0 }
                : { rotate: deg, scale: 1, opacity: 0.85 }
            }
            transition={{
              duration: isOpening ? 0.65 : 0.75,
              delay: isOpening ? idx * 0.015 : idx * 0.03,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ transformOrigin: "50% 100%" }}
            className={`absolute -top-24 w-20 h-32 rounded-t-full rounded-b-[40%] border backdrop-blur-md ${THEME.petalStyle}`}
          />
        ))}
      </div>

      {/* Center Glowing Seam */}
      <motion.div
        initial={{ scaleY: 0, opacity: 0.9 }}
        animate={{ scaleY: isOpening ? 0 : 1, opacity: isOpening ? 0 : 0.9 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className={`pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 w-[1.5px] h-full bg-gradient-to-b ${THEME.seamGlow}`}
      />

      {/* Skip Button */}
      <button
        onClick={onComplete}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-[11px] uppercase tracking-[0.25em] text-slate-400 hover:text-white transition-colors"
      >
        Skip →
      </button>
    </div>
  );
}