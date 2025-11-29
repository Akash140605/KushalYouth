// src/components/QuizPostersCarousel.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import p1 from "../../assets/images/p1.jpg";
import p2 from "../../assets/images/p2.png";
import p3 from "../../assets/images/p3.jpg";
import p4 from "../../assets/images/p4.jpg";
import p5 from "../../assets/images/p5.jpg";
import p6 from "../../assets/images/p6.jpg";
import p7 from "../../assets/images/p7.jpg";
import p8 from "../../assets/images/p8.jpg";
import p9 from "../../assets/images/p9.jpg";

const posterSlides = [
  { id: "poster-1", src: p1, title: "Quiz & Competition Poster", tag: "Participate & test yourself" },
  { id: "poster-2", src: p2, title: "Workshop / Training Poster", tag: "Learn practical skills" },
  { id: "poster-3", src: p3, title: "Cultural / Language Event", tag: "Celebrate & explore" },
  { id: "poster-4", src: p4, title: "National Day Activity", tag: "Remember & reflect" },
  { id: "poster-5", src: p5, title: "Awareness / Campaign Poster", tag: "Know your rights" },
  { id: "poster-6", src: p6, title: "Skill Development Poster", tag: "Build career skills" },
  { id: "poster-7", src: p7, title: "Digital Literacy Poster", tag: "Use tech smartly" },
  { id: "poster-8", src: p8, title: "Guidance / Counselling Poster", tag: "Plan your journey" },
  { id: "poster-9", src: p9, title: "Special Events & Series", tag: "Multiple activities" },
];

// 0 => 1 card, 1 => 2 cards, 2 => 3 cards, 3 => 4 cards
const useSlidesPerView = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const handler = () => {
      const w = window.innerWidth;
      if (w < 640) setIndex(0); // 1
      else if (w < 768) setIndex(1); // 2
      else if (w < 1024) setIndex(2); // 3
      else setIndex(3); // 4
    };
    handler();
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  const map = [1, 2, 3, 4];
  return map[index];
};

const QuizPostersCarousel = () => {
  const [startIndex, setStartIndex] = useState(0);
  const slidesPerView = useSlidesPerView();

  useEffect(() => {
    const id = setInterval(
      () => setStartIndex((prev) => (prev + slidesPerView) % posterSlides.length),
      5000
    );
    return () => clearInterval(id);
  }, [slidesPerView]);

  const goPrev = () =>
    setStartIndex(
      (prev) =>
        (prev - slidesPerView + posterSlides.length) % posterSlides.length
    );

  const goNext = () =>
    setStartIndex(
      (prev) => (prev + slidesPerView) % posterSlides.length
    );

  const getVisiblePosters = () => {
    const items = [];
    const count = Math.min(slidesPerView, posterSlides.length);
    for (let i = 0; i < count; i++) {
      const idx = (startIndex + i) % posterSlides.length;
      items.push(posterSlides[idx]);
    }
    return items;
  };

  const visible = getVisiblePosters();

  return (
    <div className="w-full space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm md:text-base font-semibold text-slate-100">
          Event Posters & Templates
        </h3>
        {posterSlides.length > slidesPerView && (
          <div className="hidden sm:flex gap-2 text-[11px] text-slate-300">
            <button
              onClick={goPrev}
              className="h-7 w-7 rounded-full bg-slate-900/90 border border-slate-700 flex items-center justify-center hover:border-emerald-400/60 hover:text-emerald-200 transition"
            >
              ‹
            </button>
            <button
              onClick={goNext}
              className="h-7 w-7 rounded-full bg-slate-900/90 border border-slate-700 flex items-center justify-center hover:border-emerald-400/60 hover:text-emerald-200 transition"
            >
              ›
            </button>
          </div>
        )}
      </div>

      {/* Centered flex row */}
      <div className="overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${startIndex}-${slidesPerView}`}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="flex justify-center items-stretch gap-3 sm:gap-4"
          >
            {visible.map((poster) => (
              <motion.div
                key={poster.id}
                whileHover={{ y: -4, scale: 1.03 }}
                transition={{ type: "spring", stiffness: 220, damping: 20 }}
                className="
                  flex-shrink-0
                  w-[75%]
                  sm:w-[48%]
                  md:w-[31%]
                  lg:w-[23%]
                  rounded-2xl border border-slate-800 bg-slate-900/90
                  overflow-hidden shadow-lg flex flex-col
                "
              >
                <div className="aspect-[3/4] bg-slate-800 overflow-hidden">
                  <img
                    src={poster.src}
                    alt={poster.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="px-3 py-2 space-y-1">
                  <p className="text-[11px] sm:text-xs font-semibold text-slate-50 line-clamp-2">
                    {poster.title}
                  </p>
                  <p className="text-[10px] text-emerald-300">{poster.tag}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {posterSlides.length > slidesPerView && (
        <div className="flex items-center justify-center gap-2 pt-1">
          {posterSlides.map((p, idx) => {
            const active = idx === startIndex;
            return (
              <button
                key={p.id}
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
  );
};

export default QuizPostersCarousel;
