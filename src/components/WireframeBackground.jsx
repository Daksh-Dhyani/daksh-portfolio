import React, { useEffect, useRef } from "react";

const PHI = (1 + Math.sqrt(5)) / 2;
const BASE_VERTICES = [
  [-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0],
  [0, -1, PHI], [0, 1, PHI], [0, -1, -PHI], [0, 1, -PHI],
  [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1],
];

const VERTICES = BASE_VERTICES.map(([x, y, z]) => {
  const len = Math.hypot(x, y, z);
  return [x / len, y / len, z / len];
});

const EDGES = [];
for (let i = 0; i < VERTICES.length; i++) {
  for (let j = i + 1; j < VERTICES.length; j++) {
    const dist = Math.hypot(
      VERTICES[i][0] - VERTICES[j][0],
      VERTICES[i][1] - VERTICES[j][1],
      VERTICES[i][2] - VERTICES[j][2]
    );
    if (dist < 1.1) EDGES.push([i, j]);
  }
}

export default function WireframeBackground({ darkMode = false }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animationFrameId;
    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove);

    // Floating 3D Polyhedrons
    const shapes = Array.from({ length: 10 }, (_, i) => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: i < 3 ? 65 + Math.random() * 40 : 22 + Math.random() * 32,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      rx: Math.random() * Math.PI * 2,
      ry: Math.random() * Math.PI * 2,
      vrx: (Math.random() - 0.5) * 0.008,
      vry: (Math.random() - 0.5) * 0.01,
      depth: 0.4 + Math.random() * 0.8,
    }));

    // Glowing Neural Network Particles
    const particles = Array.from({ length: 42 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: 1.4 + Math.random() * 1.8,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const offsetX = (mouse.x / canvas.width - 0.5) * 30;
      const offsetY = (mouse.y / canvas.height - 0.5) * 30;

      // 1. Draw Neural Particles & Connections
      const nodeColor = darkMode ? "rgba(56, 189, 248, 0.55)" : "rgba(14, 116, 144, 0.45)";
      const linkRgb = darkMode ? "99, 102, 241" : "14, 116, 144";

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = nodeColor;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const d = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (d < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(${linkRgb}, ${(1 - d / 130) * (darkMode ? 0.22 : 0.18)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      // 2. Draw 3D Rotating Wireframe Polyhedrons
      const strokeMain = darkMode ? "rgba(56, 189, 248, 0.34)" : "rgba(14, 116, 144, 0.34)";
      const strokeInner = darkMode ? "rgba(139, 92, 246, 0.22)" : "rgba(6, 182, 212, 0.24)";

      for (const s of shapes) {
        s.x += s.vx;
        s.y += s.vy;
        s.rx += s.vrx;
        s.ry += s.vry;

        if (s.x < -s.size * 2) s.x = canvas.width + s.size;
        if (s.x > canvas.width + s.size * 2) s.x = -s.size;
        if (s.y < -s.size * 2) s.y = canvas.height + s.size;
        if (s.y > canvas.height + s.size * 2) s.y = -s.size;

        const px = s.x + offsetX * s.depth;
        const py = s.y + offsetY * s.depth;

        const cosX = Math.cos(s.rx);
        const sinX = Math.sin(s.rx);
        const cosY = Math.cos(s.ry);
        const sinY = Math.sin(s.ry);

        const projected = VERTICES.map(([x, y, z]) => {
          const y1 = y * cosX - z * sinX;
          const z1 = y * sinX + z * cosX;
          const x2 = x * cosY + z1 * sinY;
          const z2 = -x * sinY + z1 * cosY;
          const scale = 2.6 / (2.6 - z2 * 0.6);
          return [px + x2 * s.size * scale, py + y1 * s.size * scale, z2];
        });

        ctx.lineWidth = s.size > 50 ? 1.25 : 0.9;
        for (const [a, b] of EDGES) {
          const p1 = projected[a];
          const p2 = projected[b];
          ctx.beginPath();
          ctx.moveTo(p1[0], p1[1]);
          ctx.lineTo(p2[0], p2[1]);
          ctx.strokeStyle = p1[2] + p2[2] > 0 ? strokeMain : strokeInner;
          ctx.stroke();
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [darkMode]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 opacity-90"
      aria-hidden="true"
    />
  );
}