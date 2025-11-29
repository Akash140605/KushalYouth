// src/components/HomePage/WorkProcess.jsx
import React from "react";
import { motion } from "framer-motion";
import { FaSearch, FaChalkboardTeacher, FaCertificate } from "react-icons/fa";

const steps = [
  {
    icon: <FaSearch size={24} />,
    title: "Find Course",
    desc: "Browse skill‑based and vocational programs curated for students.",
    color: "from-emerald-400 to-cyan-400",
  },
  {
    icon: <FaChalkboardTeacher size={24} />,
    title: "Book Your Seat",
    desc: "Reserve your slot, join batches and attend live / recorded sessions.",
    color: "from-sky-400 to-indigo-400",
  },
  {
    icon: <FaCertificate size={24} />,
    title: "Get Certificate",
    desc: "Finish quizzes, complete modules and earn shareable certificates.",
    color: "from-amber-400 to-orange-400",
  },
];

const WorkingProcess = () => {
  return (
    <div className="relative rounded-3xl border border-slate-800 bg-slate-950/80 px-4 sm:px-6 md:px-8 py-10 md:py-12 overflow-hidden">
      <div className="absolute -top-10 -left-10 w-60 h-60 bg-emerald-400/10 blur-3xl rounded-full" />
      <div className="absolute -bottom-10 right-0 w-72 h-72 bg-indigo-500/10 blur-3xl rounded-full" />

      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative text-2xl md:text-3xl font-extrabold text-slate-50 mb-1 text-center"
      >
        Working Process for
      </motion.h2>
      <motion.h3
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="relative text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-emerald-300 to-sky-300 bg-clip-text text-transparent mb-8 text-center"
      >
        Join & Benefits
      </motion.h3>

      <div className="relative max-w-5xl mx-auto">
        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, scale: 0.85, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -6, rotateX: 3, rotateY: -3 }}
              style={{ transformStyle: "preserve-3d" }}
              className="relative flex flex-col items-center text-center px-4 py-5 rounded-2xl bg-slate-900/80 border border-slate-700 shadow-xl"
            >
              <div
                className={`p-4 rounded-2xl bg-gradient-to-br ${step.color} text-slate-950 shadow-lg`}
              >
                {step.icon}
              </div>
              <h4 className="mt-4 text-base md:text-lg font-semibold text-slate-50">
                {step.title}
              </h4>
              <p className="mt-2 text-xs md:text-sm text-slate-300">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WorkingProcess;
