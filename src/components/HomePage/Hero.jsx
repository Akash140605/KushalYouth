// src/components/HomePage/Hero.jsx
import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaChalkboardTeacher,
  FaTasks,
  FaAward,
  FaUsers,
} from "react-icons/fa";

const Hero = () => {
  return (
    <section className="relative w-full overflow-hidden bg-slate-950 py-10 md:py-14">
      {/* Background gradients / glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(16,185,129,0.28),_transparent_55%)]" />
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[160%] -translate-x-1/2 rounded-[100%] bg-gradient-to-t from-emerald-500/25 via-cyan-400/10 to-transparent blur-3xl opacity-80" />

      <div className="relative z-10 w-full px-3 sm:px-4 lg:px-8">
        <div className="grid lg:grid-cols-[3fr_4fr] gap-10 items-center">
          {/* LEFT: Text + CTAs */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="inline-flex items-center gap-2 rounded-full bg-slate-900/80 border border-emerald-400/40 px-4 py-1 backdrop-blur"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-medium text-slate-100">
                Skill‑based learning • Practice quizzes • Certificates
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="space-y-4"
            >
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white leading-snug sm:leading-tight drop-shadow-lg">
                Upskill with{" "}
                <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-cyan-300 text-transparent bg-clip-text">
                  Vocational Courses
                </span>{" "}
                &{" "}
                <span className="bg-gradient-to-r from-sky-300 via-indigo-300 to-violet-300 text-transparent bg-clip-text">
                  Smart Assessments
                </span>
              </h1>

              <p className="text-sm sm:text-lg text-slate-100/90 max-w-xl">
                Join structured learning paths, solve gamified practice sets and
                track your growth with an interactive dashboard designed for
                students and young professionals.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.5 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4"
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/courses"
                  className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-3.5 rounded-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-sky-500 text-slate-900 text-sm sm:text-base font-semibold shadow-xl shadow-emerald-900/40 hover:shadow-2xl hover:shadow-emerald-900/50 transition"
                >
                  Start Learning
                </Link>
              </motion.div>

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/quizzes"
                  className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-3.5 rounded-full border border-emerald-300/60 bg-slate-950/70 text-emerald-200 text-sm sm:text-base font-semibold hover:bg-slate-900 hover:text-emerald-100 transition"
                >
                  Practice with Quizzes
                </Link>
              </motion.div>
            </motion.div>

            {/* Linear stats strip */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.4 }}
              className="mt-2 flex flex-wrap gap-3 text-[11px] sm:text-xs text-slate-300"
            >
              <span className="px-3 py-1 rounded-full bg-slate-900/80 border border-slate-700/80">
                🎓 5,000+ learners
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-900/80 border border-slate-700/80">
                📚 60+ skill modules
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-900/80 border border-slate-700/80">
                🏅 Certificates for top performers
              </span>
            </motion.div>
          </div>

          {/* RIGHT: “Brilliant‑style” 3D interactive panel instead of grid */}
          <motion.div
            className="w-full flex justify-center lg:justify-end"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25, duration: 0.5 }}
          >
            <div className="relative w-full max-w-md h-72 sm:h-80">
              {/* Rotating outer ring glow */}
              <motion.div
                className="absolute inset-6 rounded-[32px] border border-emerald-400/30"
                style={{ boxShadow: "0 0 60px rgba(16,185,129,0.3)" }}
                animate={{ rotateZ: [0, 4, -4, 0] }}
                transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* Main “screen” / panel */}
              <motion.div
                className="absolute inset-8 rounded-[26px] bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 border border-slate-700/80 overflow-hidden"
                style={{ transformStyle: "preserve-3d" }}
                animate={{ rotateX: [4, 0, 4], rotateY: [-4, 4, -4] }}
                transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.28),_transparent_60%)]" />
                <div className="relative h-full w-full p-4 flex flex-col justify-between">
                  {/* Panel header */}
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="text-[10px] tracking-[0.25em] uppercase text-slate-400">
                        Learning dashboard
                      </p>
                      <p className="text-sm font-semibold text-slate-50">
                        Today&apos;s Focus
                      </p>
                    </div>
                    <span className="px-2 py-1 rounded-full bg-emerald-400/10 border border-emerald-300/40 text-[10px] text-emerald-200">
                      Guided mode
                    </span>
                  </div>

                  {/* 3 “rows” like a UI preview */}
                  <div className="space-y-3 text-[11px]">
                    {/* Row 1: Course card */}
                    <div className="rounded-xl bg-slate-900/80 border border-slate-700/80 px-3 py-2 flex items-center justify-between gap-2">
                      <div>
                        <p className="text-slate-100 text-[11px] font-semibold">
                          Computer Basics – Module 3
                        </p>
                        <p className="text-slate-400 text-[10px]">
                          Input & Output devices • 2 lessons left
                        </p>
                      </div>
                      <span className="px-2 py-1 rounded-full bg-emerald-400/15 text-emerald-200 text-[10px]">
                        In progress
                      </span>
                    </div>

                    {/* Row 2: Practice progress */}
                    <div className="rounded-xl bg-slate-900/80 border border-slate-700/80 px-3 py-2">
                      <div className="flex justify-between mb-1">
                        <span className="text-slate-100 text-[11px]">
                          Today&apos;s practice
                        </span>
                        <span className="text-sky-300 text-[11px] font-semibold">
                          18 / 25 Qs
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
                        <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-sky-400 to-indigo-400" />
                      </div>
                    </div>

                    {/* Row 3: Stats badges */}
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-full bg-slate-900/90 border border-emerald-400/40 text-[10px] text-emerald-200">
                        7‑day streak 🔥
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-slate-900/90 border border-sky-400/40 text-[10px] text-sky-200">
                        Avg. score 82%
                      </span>
                    </div>
                  </div>

                  {/* Footer line in panel */}
                  <div className="mt-3 flex items-center justify-between text-[10px] text-slate-400">
                    <span>Next recommended step: Practice set on MS Word</span>
                    <span className="text-emerald-300 font-semibold">
                      Start →
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Floating feature badges around panel */}
              <motion.div
                className="absolute -top-2 left-3 w-28 h-20 rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-400 text-slate-950 flex flex-col items-start justify-center px-3 text-[11px] font-semibold shadow-lg"
                animate={{ y: [0, 10, 0], rotateZ: [-4, 4, -4] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                <FaChalkboardTeacher className="text-sm mb-1" />
                <span>Mentor‑led</span>
                <span className="opacity-80 text-[10px]">
                  Live & recorded sessions
                </span>
              </motion.div>

              <motion.div
                className="absolute top-6 -right-2 w-28 h-20 rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-500 text-white flex flex-col items-start justify-center px-3 text-[11px] font-semibold shadow-lg"
                animate={{ y: [0, -12, 0], rotateZ: [4, -4, 4] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              >
                <FaTasks className="text-sm mb-1" />
                <span>Practice sets</span>
                <span className="opacity-80 text-[10px]">
                  Timed & untimed modes
                </span>
              </motion.div>

              <motion.div
                className="absolute bottom-4 left-0 w-28 h-20 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950 flex flex-col items-start justify-center px-3 text-[11px] font-semibold shadow-lg"
                animate={{ y: [0, -10, 0], rotateZ: [-3, 3, -3] }}
                transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <FaAward className="text-sm mb-1" />
                <span>Certificates</span>
                <span className="opacity-80 text-[10px]">
                  After course & quiz
                </span>
              </motion.div>

              <motion.div
                className="absolute bottom-1 right-10 w-32 h-14 rounded-full bg-slate-900/90 border border-emerald-400/40 flex items-center justify-center text-[11px] text-emerald-200 shadow-lg gap-2"
                animate={{ y: [-4, 0, -4] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <FaUsers className="text-emerald-300 text-sm" />
                <span>Peer community</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
