// src/components/HomePage/CoursesSection.jsx
import React from "react";
import { motion } from "framer-motion";

const courses = [
  {
    title: "Basic Computer & IT Skills",
    level: "Beginner",
    duration: "6 weeks",
    tag: "Most Popular",
  },
  {
    title: "MS Office & Productivity",
    level: "Beginner – Intermediate",
    duration: "4 weeks",
    tag: "Student Favorite",
  },
  {
    title: "Digital Marketing Essentials",
    level: "Intermediate",
    duration: "8 weeks",
    tag: "Career Focused",
  },
  {
    title: "Tally & Accounting Basics",
    level: "Beginner",
    duration: "6 weeks",
    tag: "Job Oriented",
  },
];

const CoursesSection = () => {
  return (
    <div className="w-full">
      <div className="text-center space-y-2 mb-6">
        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-50">
          Trending Courses
        </h2>
        <p className="text-sm md:text-base text-slate-300 max-w-2xl mx-auto">
          Explore high‑demand vocational and skill‑based programs chosen by
          students just like you.
        </p>
      </div>

      <div className="grid gap-5 md:gap-6 md:grid-cols-2">
        {courses.map((course, index) => (
          <motion.div
            key={course.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.4 }}
            whileHover={{ y: -6, rotateX: 3, rotateY: -3 }}
            style={{ transformStyle: "preserve-3d" }}
            className="group rounded-2xl border border-slate-800 bg-slate-900/80 p-5 md:p-6 hover:border-emerald-400/60 transition shadow-lg"
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold text-slate-50">
                {course.title}
              </h3>
              <span className="text-[11px] px-2 py-[2px] rounded-full bg-emerald-400/10 text-emerald-300 border border-emerald-400/30">
                {course.tag}
              </span>
            </div>
            <p className="text-xs md:text-sm text-slate-300 mb-3">
              Learn from structured modules, hands‑on practice and regular quiz
              assessments to build confidence.
            </p>
            <div className="flex items-center justify-between text-[11px] md:text-xs text-slate-300">
              <span>Level: {course.level}</span>
              <span>Duration: {course.duration}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default CoursesSection;
