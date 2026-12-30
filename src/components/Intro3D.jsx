import React, { useEffect } from "react";
import { motion } from "framer-motion";

export default function Intro3D({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2300);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.12,
        filter: "blur(10px)",
        transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
      }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#040714] text-white overflow-hidden"
    >
      {/* Ambient Electric Glow Behind 3D Emblem */}
      <div className="pointer-events-none absolute w-[28rem] h-[28rem] rounded-full bg-cyan-500/20 blur-[120px]" />
      <div className="pointer-events-none absolute w-[22rem] h-[22rem] rounded-full bg-indigo-600/25 blur-[100px]" />

      {/* 3D Rotating Cube / Rings */}
      <div className="relative mb-10 flex items-center justify-center" style={{ perspective: "900px" }}>
        <motion.div
          animate={{ rotateX: [0, 360], rotateY: [0, 360] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
          className="relative w-24 h-24"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* 6 Faces of the 3D Wireframe Cube */}
          {[
            "translateZ(48px)",
            "rotateY(180deg) translateZ(48px)",
            "rotateY(90deg) translateZ(48px)",
            "rotateY(-90deg) translateZ(48px)",
            "rotateX(90deg) translateZ(48px)",
            "rotateX(-90deg) translateZ(48px)",
          ].map((transform, idx) => (
            <div
              key={idx}
              style={{ transform }}
              className="absolute inset-0 rounded-xl border border-cyan-400/70 bg-indigo-500/10 shadow-[0_0_20px_rgba(34,211,238,0.25)] backdrop-blur-sm"
            />
          ))}
        </motion.div>

        {/* Orbiting Ring */}
        <motion.div
          animate={{ rotateZ: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="absolute w-40 h-40 rounded-full border border-dashed border-indigo-400/40"
        />
      </div>

      {/* 3D Title Reveal */}
      <motion.div
        initial={{ opacity: 0, y: 20, rotateX: 45 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="text-center px-4"
      >
        <p className="text-[11px] uppercase tracking-[0.35em] text-cyan-400 mb-2">
          Initializing Portfolio
        </p>
        <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight bg-gradient-to-r from-cyan-300 via-indigo-300 to-violet-300 bg-clip-text text-transparent">
          DAKSH DHYANI
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-slate-400 tracking-wide">
          AI Engineer • Data Science • Builder
        </p>
      </motion.div>

      {/* Animated Loading Bar */}
      <div className="mt-8 w-52 h-1 rounded-full bg-white/10 overflow-hidden">
        <motion.div
          initial={{ x: "-100%" }}
          animate={{ x: "0%" }}
          transition={{ duration: 2.0, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-violet-500"
        />
      </div>

      {/* Skip Button */}
      <button
        onClick={onComplete}
        className="mt-6 text-[11px] uppercase tracking-widest text-slate-500 hover:text-cyan-300 transition-colors"
      >
        Skip Intro →
      </button>
    </motion.div>
  );
}