// src/components/HomePage/Banner.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import it1 from "../assets/images/it1.jpg";
import it2 from "../assets/images/it2.jpg";
import it3 from "../assets/images/it3.jpg";
import it4 from "../assets/images/it4.jpg";
import it5 from "../assets/images/it5.jpg";
import it6 from "../assets/images/it6.jpg";
import it7 from "../assets/images/it7.jpg";

const slides = [
  {
    src: it1,
    title: "Event & Quiz Highlight",
    subtitle: "Explore recent activities, announcements and student achievements.",
  },
  {
    src: it2,
    title: "Practice & Lab Sessions",
    subtitle: "Hands‑on learning through guided practice and real setups.",
  },
  {
    src: it3,
    title: "Skill Building Workshops",
    subtitle: "Grow your computer and digital skills step by step.",
  },
  {
    src: it4,
    title: "Awareness & Campaigns",
    subtitle: "Stay informed with digital, social and academic initiatives.",
  },
  {
    src: it5,
    title: "Guidance & Counselling",
    subtitle: "Get clarity on courses, careers and next learning steps.",
  },
  {
    src: it6,
    title: "Series & Weekly Activities",
    subtitle: "Regular tasks, challenges and events to keep you consistent.",
  },
  {
    src: it7,
    title: "Certificates & Recognition",
    subtitle: "Highlighting efforts, improvements and top performers.",
  },
];

const BannerCarousel = () => {
  const [current, setCurrent] = useState(0);

  // Auto‑play every 5s
  useEffect(() => {
    const id = setInterval(
      () => setCurrent((prev) => (prev + 1) % slides.length),
      5000
    );
    return () => clearInterval(id);
  }, []);

  const handleDotClick = (idx) => setCurrent(idx);

  return (
    <div className="w-full">
      <div className="relative rounded-3xl border border-slate-800 bg-slate-900/60 overflow-hidden shadow-[0_0_40px_rgba(15,118,110,0.35)]">
        {/* Image area */}
        <div className="relative w-full aspect-[16/7] sm:aspect-[16/6] md:aspect-[16/5] overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.img
              key={slides[current].src}
              src={slides[current].src}
              alt={slides[current].title}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="w-full h-full object-cover"
            />
          </AnimatePresence>

          {/* Dark fade + top gradient line */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-slate-950/70" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-400 via-sky-400 to-indigo-400 opacity-80" />

          {/* Caption overlay */}
          <div className="absolute inset-x-0 bottom-0 px-4 sm:px-6 pb-4 sm:pb-5">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
              <div>
                <p className="text-[11px] sm:text-xs font-semibold tracking-[0.3em] uppercase text-emerald-300 mb-1">
                  Updates & Highlights
                </p>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-50">
                  {slides[current].title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-200 max-w-xl">
                  {slides[current].subtitle}
                </p>
              </div>

              {/* Small pill on the right */}
              <div className="self-start sm:self-auto px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-700 text-[11px] sm:text-xs text-slate-200">
                Stay connected with the latest events, sessions and notices.
              </div>
            </div>
          </div>
        </div>

        {/* Dots navigation */}
        <div className="flex items-center justify-center gap-2 py-3 bg-slate-950/80">
          {slides.map((_, idx) => {
            const active = idx === current;
            return (
              <button
                key={idx}
                onClick={() => handleDotClick(idx)}
                className="group"
              >
                <span
                  className={`block h-2 w-2 rounded-full transition-all ${
                    active
                      ? "w-6 bg-emerald-400"
                      : "bg-slate-600 group-hover:bg-slate-400"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default BannerCarousel;
