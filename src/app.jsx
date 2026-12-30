import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sun,
  Moon,
  Menu,
  X,
  ArrowUpRight,
  Github,
  Mail,
  Linkedin,
  Instagram,
  Download,
  Copy,
  Check,
  Terminal,
  Cpu,
  Database,
  Award,
  Briefcase,
  GraduationCap,
  Send,
  ArrowUp,
  Phone,
} from "lucide-react";
import {
  PERSONAL_INFO,
  SKILLS,
  PROJECTS,
  EDUCATION,
  ACHIEVEMENTS,
  EXPERIENCE,
  CERTIFICATES,
} from "./data/portfolioData";
import Tilt3DCard from "./components/Tilt3DCard";
import WireframeBackground from "./components/WireframeBackground";
import Intro3D from "./components/Intro3D";

const LINKEDIN_URL =
  PERSONAL_INFO.linkedin ||
  "https://www.linkedin.com/in/daksh-dhyani-671032378/";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Experience", href: "#experience" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];

const CATEGORIES = ["All", "AI", "Data Science", "Software"];

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [formStatus, setFormStatus] = useState("idle"); // idle | sent

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [darkMode]);

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleDownloadResume = () => {
    const resumeText = `DAKSH DHYANI
${PERSONAL_INFO.role}
${PERSONAL_INFO.location}
Email: ${PERSONAL_INFO.email} | Phone: ${PERSONAL_INFO.phone}
GitHub: ${PERSONAL_INFO.github}
LinkedIn: ${LINKEDIN_URL}

SUMMARY
${PERSONAL_INFO.bio}

EDUCATION
- BCA in Data Science | Chandigarh University (Semester 3, UID: 25BCD10089)
- Class 12 CBSE (PCM / Non-Medical) | 59%

SKILLS
${SKILLS.map((s) => `- ${s.category}: ${s.items.join(", ")}`).join("\n")}

KEY PROJECTS
${PROJECTS.map(
  (p) =>
    `- ${p.title}: ${p.description} ${
      p.liveUrl ? `(${p.liveUrl})` : p.githubUrl ? `(${p.githubUrl})` : ""
    }`
).join("\n")}

EXPERIENCE & ACHIEVEMENTS
- Store Operations, Blinkit
- Social Internship, Sewa Bharti Haryana
- Campus Ambassador, CU InnovFest 2026
- Technical Team Leadership (LOR)
`;
    const blob = new Blob([resumeText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Daksh_Dhyani_Resume.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;
    setFormStatus("sent");
    setFormState({ name: "", email: "", message: "" });
    setTimeout(() => setFormStatus("idle"), 4000);
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <div
      className={`relative min-h-screen overflow-x-clip transition-colors duration-300 ${
        darkMode ? "bg-[#070b1a] text-zinc-100" : "bg-slate-50 text-zinc-900"
      }`}
    >
      {/* 3D Animated Opening Intro */}
      <AnimatePresence>
      {showIntro && <Intro3D mode="side" onComplete={() => setShowIntro(false)} />}
      </AnimatePresence>

      {/* Interactive Neural + 3D Wireframe Backdrop */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className={
            darkMode
              ? "absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(56,189,248,0.2),_transparent_52%),radial-gradient(ellipse_at_top_right,_rgba(139,92,246,0.22),_transparent_54%),radial-gradient(ellipse_at_bottom,_rgba(37,99,235,0.2),_#060914_78%)]"
              : "absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(56,189,248,0.2),_transparent_55%),radial-gradient(ellipse_at_top_right,_rgba(14,116,144,0.12),_transparent_55%),linear-gradient(180deg,_#f8fafc_0%,_#f1f5f9_100%)]"
          }
        />

        <WireframeBackground darkMode={darkMode} />

        <div
          className={`absolute inset-0 ${
            darkMode ? "bg-grid-dark opacity-50" : "bg-grid-light opacity-55"
          }`}
        />
      </div>

      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#0f172a]/95 text-slate-100 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          <a
            href="#home"
            className="font-semibold tracking-tight text-sm md:text-base flex items-center gap-2 text-cyan-300"
          >
            <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee] inline-block" />
            <span>Daksh Dhyani</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-300">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-cyan-300 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle theme"
              className="p-2 rounded-lg border border-slate-700 hover:bg-slate-800 transition-colors"
            >
              {darkMode ? (
                <Sun className="w-4 h-4 text-amber-300" />
              ) : (
                <Moon className="w-4 h-4 text-cyan-300" />
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
              className="md:hidden p-2 rounded-lg border border-slate-700"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-slate-800 bg-[#0f172a]/98 backdrop-blur-xl overflow-hidden"
            >
              <div className="px-5 py-4 flex flex-col gap-3 text-sm">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-1.5 text-slate-300 hover:text-cyan-300"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main className="relative z-10 max-w-6xl mx-auto px-5">
        {/* HERO SECTION WITH 3D PORTRAIT */}
        <section id="home" className="py-20 md:py-32 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs border border-cyan-500/30 bg-white/80 dark:bg-indigo-500/15 text-cyan-800 dark:text-cyan-200 backdrop-blur-sm mb-6"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-500 animate-pulse" />
                Available for AI & Data Science Opportunities
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08 }}
                className="text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tight leading-[1.08]"
              >
                <span className="text-electric">{PERSONAL_INFO.name}</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.16 }}
                className="mt-4 text-xl sm:text-2xl font-light text-slate-700 dark:text-zinc-200 tracking-tight"
              >
                {PERSONAL_INFO.tagline}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.22 }}
                className="mt-6 text-base sm:text-lg text-slate-600 dark:text-zinc-300 leading-relaxed max-w-2xl"
              >
                {PERSONAL_INFO.bio}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.28 }}
                className="mt-10 flex flex-wrap items-center gap-3"
              >
                <a
                  href="#projects"
                  className="px-5 py-2.5 rounded-lg text-sm font-medium text-white bg-gradient-to-r from-sky-600 via-indigo-600 to-cyan-500 hover:opacity-95 shadow-lg shadow-cyan-500/20 transition-all inline-flex items-center gap-2"
                >
                  Explore Projects
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <button
                  onClick={handleDownloadResume}
                  className="px-5 py-2.5 rounded-lg text-sm font-medium border border-slate-300 dark:border-zinc-700 bg-white/85 dark:bg-white/5 backdrop-blur-sm hover:border-cyan-500/60 transition-colors inline-flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </button>

                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-2.5 rounded-lg border border-slate-300 dark:border-zinc-700 bg-white/85 dark:bg-white/5 backdrop-blur-sm hover:border-cyan-500/60 transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>

                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-2.5 rounded-lg border border-slate-300 dark:border-zinc-700 bg-white/85 dark:bg-white/5 backdrop-blur-sm hover:border-cyan-500/60 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </motion.div>
            </div>

            {/* Right 3D Interactive Photo Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-5 flex justify-center lg:justify-end"
            >
              <div className="relative w-full max-w-[340px]">
                <div className="absolute -inset-1 rounded-[1.75rem] bg-gradient-to-tr from-cyan-500/35 via-indigo-500/35 to-sky-400/35 blur-lg animate-glow-pulse" />

                <Tilt3DCard className="relative w-full rounded-3xl p-[2px] bg-gradient-to-tr from-cyan-400/70 via-indigo-500/70 to-sky-500/70">
                  <div className="relative overflow-hidden rounded-[22px] aspect-[4/5] bg-slate-900">
                    <img
                      src="/daksh.jpeg"
                      alt="Daksh Dhyani"
                      className="w-full h-full object-cover object-center"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                    <div
                      style={{ transform: "translateZ(30px)" }}
                      className="absolute bottom-3 left-3 right-3 p-3.5 rounded-xl border border-cyan-400/30 bg-slate-950/75 backdrop-blur-md text-white shadow-lg"
                    >
                      <p className="text-xs font-semibold tracking-wide">Daksh Dhyani</p>
                      <p className="text-[11px] text-cyan-200/90">
                        BCA Data Science • Chandigarh Univ.
                      </p>
                    </div>
                  </div>
                </Tilt3DCard>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 2. ABOUT ME */}
        <motion.section
          id="about"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="py-20 border-t border-slate-200/80 dark:border-white/10"
        >
          <p className="text-xs uppercase tracking-widest text-cyan-700 dark:text-cyan-400 font-semibold mb-3">
            01 / About
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-10">
            About Me
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 p-6 sm:p-8 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white/88 dark:bg-slate-900/75 backdrop-blur-md shadow-sm">
              <p className="text-slate-700 dark:text-zinc-200 leading-relaxed text-base sm:text-lg">
                From Haryana, India and currently pursuing my{" "}
                <strong className="font-medium text-slate-900 dark:text-white">
                  BCA in Data Science at Chandigarh University
                </strong>
                , I enjoy bridging analytical thinking with clean engineering. Whether I am
                building a Generative AI assistant like{" "}
                <strong className="font-medium text-slate-900 dark:text-white">Nexora AI</strong>,
                structuring sales dashboards, or learning ethical hacking concepts, my goal is
                simple: build intelligent systems that feel effortless to use.
              </p>
            </div>

            <div className="p-6 sm:p-8 rounded-2xl border border-slate-800 bg-[#0f172a] text-slate-100 flex flex-col justify-between gap-6 shadow-md">
              <div>
                <p className="text-xs text-cyan-300 uppercase tracking-wider">Career Goal</p>
                <p className="mt-1 font-medium text-lg">AI Engineer / Generative AI Developer</p>
              </div>
              <div>
                <p className="text-xs text-cyan-300 uppercase tracking-wider">Base</p>
                <p className="mt-1 font-medium">Chandigarh • Haryana, India</p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* 3. SKILLS */}
        <motion.section
          id="skills"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="py-20 border-t border-slate-200/80 dark:border-white/10"
        >
          <p className="text-xs uppercase tracking-widest text-cyan-700 dark:text-cyan-400 font-semibold mb-3">
            02 / Capabilities
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-10">
            Technical Stack
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {SKILLS.map((group, idx) => (
              <div
                key={group.category}
                className="p-6 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white/88 dark:bg-slate-900/75 backdrop-blur-md hover:border-cyan-500/50 transition-colors shadow-sm"
              >
                <div className="flex items-center gap-2 mb-5">
                  {idx === 0 && <Terminal className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />}
                  {idx === 1 && <Cpu className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />}
                  {idx === 2 && <Database className="w-4 h-4 text-sky-600 dark:text-sky-400" />}
                  <h3 className="font-medium text-sm">{group.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 text-xs rounded-full border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 text-slate-700 dark:text-zinc-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* 4. PROJECTS (3D TILT CARDS + DASHBOARD SCREENSHOTS) */}
        <motion.section
          id="projects"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeUp}
          className="py-20 border-t border-slate-200/80 dark:border-white/10"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-widest text-cyan-700 dark:text-cyan-400 font-semibold mb-3">
                03 / Work
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                Featured Projects
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors border ${
                    selectedCategory === cat
                      ? "bg-[#0f172a] text-cyan-300 border-cyan-500/50"
                      : "bg-white/85 dark:bg-white/5 border-slate-200 dark:border-white/15 text-slate-700 dark:text-zinc-300 hover:border-cyan-500/50"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredProjects.map((project) => (
              <Tilt3DCard
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer p-6 sm:p-7 rounded-2xl border border-slate-800/90 bg-[#0f172a]/95 text-slate-100 backdrop-blur-md hover:border-cyan-400/70 hover:shadow-[0_0_25px_rgba(34,211,238,0.16)] transition-all flex flex-col justify-between h-full"
              >
                <div>
                  {project.previewImage && (
                    <div className="mb-5 overflow-hidden rounded-xl border border-white/10 bg-[#090d1a]">
                      <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/10 bg-black/40">
                        <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                        <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                        <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                        <span className="ml-2 text-[10px] text-slate-400 truncate">
                          {project.liveUrl
                            ? project.liveUrl.replace(/^https?:\/\//, "")
                            : project.title}
                        </span>
                      </div>
                      <img
                        src={project.previewImage}
                        alt={`${project.title} dashboard preview`}
                        className="w-full h-44 object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                      />
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span className="text-[11px] uppercase tracking-wider text-cyan-400 font-medium">
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="text-[11px] px-2.5 py-0.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 text-cyan-200">
                        Featured
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-semibold tracking-tight text-white group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] px-2.5 py-1 rounded-md bg-white/10 text-slate-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg bg-gradient-to-r from-indigo-600 to-cyan-500 text-white hover:opacity-95 transition-opacity"
                      >
                        Live Demo
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg border border-white/20 hover:border-cyan-400/60 hover:bg-white/10 transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        Code
                      </a>
                    )}
                  </div>
                </div>
              </Tilt3DCard>
            ))}
          </div>
        </motion.section>

        {/* 5. EDUCATION & ACHIEVEMENTS */}
        <motion.section
          id="education"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="py-20 border-t border-slate-200/80 dark:border-white/10 grid grid-cols-1 md:grid-cols-2 gap-12"
        >
          <div>
            <p className="text-xs uppercase tracking-widest text-cyan-700 dark:text-cyan-400 font-semibold mb-3">
              04 / Education
            </p>
            <h2 className="text-2xl font-semibold tracking-tight mb-8 flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-cyan-600 dark:text-cyan-400" /> Academic
              Background
            </h2>
            <div className="space-y-4">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.degree}
                  className="p-5 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white/88 dark:bg-slate-900/75 backdrop-blur-md shadow-sm"
                >
                  <p className="text-xs text-cyan-700 dark:text-cyan-400 mb-1">{edu.period}</p>
                  <h3 className="font-medium text-base">{edu.degree}</h3>
                  <p className="text-sm text-slate-600 dark:text-zinc-300 mt-0.5">
                    {edu.institution}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-zinc-400 mt-2.5 leading-relaxed">
                    {edu.details}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest text-cyan-700 dark:text-cyan-400 font-semibold mb-3">
              05 / Leadership & Recognition
            </p>
            <h2 className="text-2xl font-semibold tracking-tight mb-8 flex items-center gap-2">
              <Award className="w-5 h-5 text-indigo-600 dark:text-indigo-400" /> Achievements
            </h2>
            <div className="space-y-4">
              {ACHIEVEMENTS.map((item) => (
                <div
                  key={item.title}
                  className="p-5 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white/88 dark:bg-slate-900/75 backdrop-blur-md shadow-sm"
                >
                  <p className="text-xs text-indigo-700 dark:text-indigo-300 mb-1">
                    {item.subtitle}
                  </p>
                  <h3 className="font-medium text-base">{item.title}</h3>
                  <p className="text-xs text-slate-500 dark:text-zinc-400 mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* 6. EXPERIENCE */}
        <motion.section
          id="experience"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="py-20 border-t border-slate-200/80 dark:border-white/10"
        >
          <p className="text-xs uppercase tracking-widest text-cyan-700 dark:text-cyan-400 font-semibold mb-3">
            06 / Experience
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-10 flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-cyan-600 dark:text-cyan-400" /> Practical
            Experience
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {EXPERIENCE.map((exp) => (
              <div
                key={exp.organization}
                className="p-6 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white/88 dark:bg-slate-900/75 backdrop-blur-md hover:border-cyan-500/40 transition-colors shadow-sm"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="font-semibold text-base">{exp.role}</h3>
                  <span className="text-xs text-slate-500 dark:text-zinc-400">{exp.period}</span>
                </div>
                <p className="text-sm text-indigo-700 dark:text-indigo-300 font-medium">
                  {exp.organization}
                </p>
                <p className="mt-3 text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* 7. CERTIFICATES */}
        <motion.section
          id="certificates"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="py-20 border-t border-slate-200/80 dark:border-white/10"
        >
          <p className="text-xs uppercase tracking-widest text-cyan-700 dark:text-cyan-400 font-semibold mb-3">
            07 / Credentials
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-10">
            Certificates & Programs
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {CERTIFICATES.map((cert) => (
              <div
                key={cert.title}
                className="p-6 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white/88 dark:bg-slate-900/75 backdrop-blur-md flex flex-col justify-between hover:border-cyan-500/40 transition-colors shadow-sm"
              >
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
                    {cert.date}
                  </span>
                  <h3 className="mt-2 font-medium text-base leading-snug">{cert.title}</h3>
                  <p className="mt-1.5 text-xs text-slate-600 dark:text-zinc-300">{cert.issuer}</p>
                </div>
                <p className="mt-4 pt-4 border-t border-slate-200/80 dark:border-white/10 text-xs text-slate-500 dark:text-zinc-400">
                  {cert.note}
                </p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* 8. CONTACT */}
        <motion.section
          id="contact"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="py-20 border-t border-slate-200/80 dark:border-white/10"
        >
          <p className="text-xs uppercase tracking-widest text-cyan-700 dark:text-cyan-400 font-semibold mb-3">
            08 / Contact
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-4">
            Let’s Build Something Intelligent
          </h2>
          <p className="text-slate-600 dark:text-zinc-300 mb-10 max-w-xl">
            Open to AI / Data Science internships, collaborations, and interesting technical
            projects.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <div className="p-4 rounded-xl border border-slate-200/90 dark:border-white/10 bg-white/88 dark:bg-slate-900/75 backdrop-blur-md flex items-center justify-between gap-3">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex items-center gap-3 text-sm hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
                >
                  <Mail className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                  <span>{PERSONAL_INFO.email}</span>
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="p-2 rounded-lg hover:bg-slate-200/60 dark:hover:bg-white/10 transition-colors"
                  aria-label="Copy email"
                >
                  {copiedEmail ? (
                    <Check className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <Copy className="w-4 h-4 text-slate-500" />
                  )}
                </button>
              </div>

              <div className="p-4 rounded-xl border border-slate-200/90 dark:border-white/10 bg-white/88 dark:bg-slate-900/75 backdrop-blur-md flex items-center gap-3 text-sm">
                <Phone className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span>{PERSONAL_INFO.phone}</span>
              </div>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl border border-slate-200/90 dark:border-white/10 bg-white/88 dark:bg-slate-900/75 backdrop-blur-md flex items-center justify-between text-sm hover:border-cyan-500/60 transition-colors"
              >
                <span className="flex items-center gap-3">
                  <Github className="w-4 h-4 text-slate-700 dark:text-zinc-200" />
                  github.com/Daksh-Dhyani
                </span>
                <ArrowUpRight className="w-4 h-4 text-slate-500" />
              </a>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl border border-slate-200/90 dark:border-white/10 bg-white/88 dark:bg-slate-900/75 backdrop-blur-md text-sm flex items-center justify-between hover:border-cyan-500/60 transition-colors"
                >
                  <span className="flex items-center gap-2 text-slate-700 dark:text-zinc-200">
                    <Linkedin className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                    LinkedIn
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-500" />
                </a>

                {PERSONAL_INFO.instagram ? (
                  <a
                    href={PERSONAL_INFO.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-xl border border-slate-200/90 dark:border-white/10 bg-white/88 dark:bg-slate-900/75 backdrop-blur-md text-sm flex items-center justify-between hover:border-cyan-500/60 transition-colors"
                  >
                    <span className="flex items-center gap-2 text-slate-700 dark:text-zinc-200">
                      <Instagram className="w-4 h-4 text-pink-500" />
                      Instagram
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-500" />
                  </a>
                ) : (
                  <div className="p-4 rounded-xl border border-slate-200/90 dark:border-white/10 bg-white/88 dark:bg-slate-900/75 backdrop-blur-md text-sm flex items-center gap-2 text-slate-500 dark:text-zinc-400">
                    <Instagram className="w-4 h-4" />
                    <span>Instagram [Add URL]</span>
                  </div>
                )}
              </div>
            </div>

            <form
              onSubmit={handleContactSubmit}
              className="p-6 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white/88 dark:bg-slate-900/75 backdrop-blur-md space-y-4 shadow-sm"
            >
              <div>
                <label className="block text-xs text-slate-500 dark:text-zinc-400 mb-1.5">
                  Name
                </label>
                <input
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-black/40 focus:outline-none focus:border-cyan-500"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-500 dark:text-zinc-400 mb-1.5">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-black/40 focus:outline-none focus:border-cyan-500"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-500 dark:text-zinc-400 mb-1.5">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Tell me about your project or opportunity..."
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-black/40 focus:outline-none focus:border-cyan-500 resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-lg text-sm font-medium bg-gradient-to-r from-sky-600 via-indigo-600 to-cyan-500 text-white hover:opacity-95 shadow-md shadow-cyan-500/20 transition-all inline-flex items-center justify-center gap-2"
              >
                {formStatus === "sent" ? (
                  <>
                    <Check className="w-4 h-4" /> Message Recorded
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" /> Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </motion.section>
      </main>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl border border-cyan-500/30 bg-[#0f172a] text-slate-100 p-6 sm:p-8 shadow-2xl shadow-cyan-500/15"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-cyan-400">
                    {selectedProject.category}
                  </span>
                  <h3 className="text-2xl font-semibold tracking-tight mt-1 text-white">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-1.5 rounded-lg hover:bg-white/10"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {selectedProject.previewImage && (
                <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-[#090d1a]">
                  <img
                    src={selectedProject.previewImage}
                    alt={`${selectedProject.title} full dashboard`}
                    className="w-full h-56 object-cover object-top"
                  />
                </div>
              )}

              <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                {selectedProject.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {selectedProject.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2.5 py-1 rounded-md bg-white/10 text-slate-200"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-600 to-cyan-500 text-white hover:opacity-95 transition-opacity"
                  >
                    Live Demo
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg border border-white/20 hover:border-cyan-400/60 hover:bg-white/10 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    View Repository
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-800/80 bg-[#0f172a] text-slate-400 py-8 mt-10">
        <div className="max-w-6xl mx-auto px-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} Daksh Dhyani. Built with React, Vite & Tailwind CSS.</p>
          <a
            href="#home"
            className="inline-flex items-center gap-1 hover:text-cyan-300 transition-colors"
          >
            Back to top <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </footer>
    </div>
  );
}