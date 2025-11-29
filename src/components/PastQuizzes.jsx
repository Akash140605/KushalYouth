// src/components/PastQuizzes.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTrophy, FaMedal, FaCalendarAlt, FaUsers } from "react-icons/fa";

const pastQuizzes = [
  {
    id: "itclinic-2025-09-01",
    title: "ITClinic Membership Quiz",
    date: "01 September 2025",
    tag: "Membership Quiz",
    description:
      "Introductory membership quiz focusing on basic IT, digital skills and general awareness.",
    winners: [
      { rank: "1st", name: "Mayank Kalra" },
      { rank: "2nd", name: "Shivansh Mishra" },
      { rank: "3rd", name: "Rajat Singh" },
    ],
  },
  {
    id: "hindi-diwas-2025-09-14",
    title: "Hindi Diwas Quiz",
    date: "14 September 2025",
    tag: "Language & Culture",
    description:
      "Celebration of Hindi Diwas with questions based on Hindi language, literature and culture.",
    winners: [
      { rank: "1st", name: "Akanksha Gupta" },
      { rank: "2nd", name: "Lavish Kumar" },
      { rank: "3rd", name: "Nidhi Gangwar" },
    ],
  },
  {
  id: "engineers-day-technical-quiz-2025-09-15",
  title: "Engineers' Day Technical Quiz",
  date: "15 September 2025",
  tag: "Engineering & Technology",
  description:
    "Engineers' Day technical quiz organised at Atal Auditorium, MJPRU, focusing on core engineering concepts, problem-solving and innovation.",
  winners: [
    { rank: "1st", name: "Harshit Tiwari" },
    { rank: "2nd", name: "Shubham Sharma" },
    { rank: "3rd", name: "Surbhi Rana" }
  ],
},
  {
    id: "gandhi-jayanti-2025-10-02",
    title: "Gandhi Jayanti Quiz",
    date: "02 October 2025",
    tag: "National Event",
    description:
      "Quiz based on the life, principles and contributions of Mahatma Gandhi.",
    winners: [
      { rank: "1st", name: "Nidhi Gangwar" },
      { rank: "2nd", name: "Arti Gupta" },
      { rank: "3rd", name: "Vidhi" },
    ],
  },
];

const VISIBLE_CARDS = 3; // desktop pe 3 dikhenge

const PastQuizzes = () => {
  const [startIndex, setStartIndex] = useState(0);

  // Auto‑slide every 6s
  useEffect(() => {
    const id = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % pastQuizzes.length);
    }, 6000);
    return () => clearInterval(id);
  }, []);

  const goNext = () =>
    setStartIndex((prev) => (prev + 1) % pastQuizzes.length);
  const goPrev = () =>
    setStartIndex(
      (prev) => (prev - 1 + pastQuizzes.length) % pastQuizzes.length
    );

  // Helper to get visible items with wrap‑around
  const getVisibleQuizzes = () => {
    const items = [];
    for (let i = 0; i < Math.min(VISIBLE_CARDS, pastQuizzes.length); i++) {
      const idx = (startIndex + i) % pastQuizzes.length;
      items.push(pastQuizzes[idx]);
    }
    return items;
  };

  const visibleQuizzes = getVisibleQuizzes();

  return (
    <div className="w-full space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-emerald-300 to-sky-300 bg-clip-text text-transparent">
          Past Quizzes & Winners
        </h2>
        <p className="text-sm md:text-base text-slate-300 max-w-2xl mx-auto">
          A quick look at our recent quiz events and the toppers who made their
          mark.
        </p>
      </div>

      {/* Carousel wrapper */}
      <div className="relative">
        {/* Left arrow (desktop/tablet) */}
        {pastQuizzes.length > 1 && (
          <button
            onClick={goPrev}
            className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 z-10 h-8 w-8 rounded-full bg-slate-900/90 border border-slate-700 text-slate-200 items-center justify-center hover:border-emerald-400/60 hover:text-emerald-200 transition"
          >
            ‹
          </button>
        )}

        {/* Cards row */}
        <div className="mx-0 sm:mx-6 overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={startIndex} // group re‑renders on slide change
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5"
            >
              {visibleQuizzes.map((quiz) => (
                <motion.div
                  key={quiz.id}
                  whileHover={{ y: -4, rotateX: 2, rotateY: -2 }}
                  transition={{ type: "spring", stiffness: 200, damping: 18 }}
                  style={{ transformStyle: "preserve-3d" }}
                  className="relative rounded-2xl border border-slate-800 bg-slate-900/85 p-4 md:p-5 overflow-hidden shadow-[0_0_32px_rgba(15,118,110,0.25)] flex flex-col gap-3"
                >
                  {/* Accent line */}
                  <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-emerald-400 via-sky-400 to-indigo-400" />

                  {/* Header */}
                  <div className="pt-2 space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-[10px] text-emerald-300">
                      <FaCalendarAlt className="text-emerald-300" />
                      <span>{quiz.date}</span>
                      <span className="mx-1 text-slate-500">•</span>
                      <span className="px-2 py-[2px] rounded-full border border-emerald-400/40 text-[9px]">
                        {quiz.tag}
                      </span>
                    </div>
                    <h3 className="text-sm md:text-base font-bold text-slate-50">
                      {quiz.title}
                    </h3>
                    <p className="text-[11px] md:text-xs text-slate-300 line-clamp-3">
                      {quiz.description}
                    </p>
                  </div>

                  {/* Winners list (compact) */}
                  <div className="space-y-2 mt-1">
                    <div className="inline-flex items-center gap-2 rounded-full bg-slate-800/80 px-3 py-1 text-[10px] font-semibold text-amber-200">
                      <FaTrophy className="text-amber-300" />
                      <span>Top 3 Winners</span>
                    </div>
                    <ul className="space-y-1.5 text-[11px] md:text-xs text-slate-100">
                      {quiz.winners.map((w) => (
                        <li
                          key={w.rank}
                          className="flex items-center justify-between rounded-xl bg-slate-900/90 border border-slate-700/80 px-2.5 py-1.5"
                        >
                          <span className="inline-flex items-center gap-1.5">
                            <FaMedal className="text-amber-300 text-xs" />
                            <span className="font-semibold">{w.rank}</span>
                          </span>
                          <span className="text-slate-200 truncate max-w-[120px]">
                            {w.name}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Footer info */}
                  <div className="mt-auto flex items-center justify-between text-[10px] text-slate-400 pt-1">
                    <span className="inline-flex items-center gap-1">
                      <FaUsers className="text-sky-300" />
                      <span>Recognised with certificates</span>
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right arrow (desktop/tablet) */}
        {pastQuizzes.length > 1 && (
          <button
            onClick={goNext}
            className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 z-10 h-8 w-8 rounded-full bg-slate-900/90 border border-slate-700 text-slate-200 items-center justify-center hover:border-emerald-400/60 hover:text-emerald-200 transition"
          >
            ›
          </button>
        )}

        {/* Dots below (mobile + desktop) */}
        {pastQuizzes.length > 1 && (
          <div className="mt-4 flex items-center justify-center gap-2">
            {pastQuizzes.map((quiz, idx) => {
              const active = idx === startIndex;
              return (
                <button
                  key={quiz.id}
                  onClick={() => setStartIndex(idx)}
                  className="group"
                >
                  <span
                    className={`block h-2 w-2 rounded-full transition-all ${
                      active
                        ? "w-5 bg-emerald-400"
                        : "bg-slate-600 group-hover:bg-slate-400"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default PastQuizzes;
