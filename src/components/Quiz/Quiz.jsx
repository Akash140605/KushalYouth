// src/pages/QuizList.jsx
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaLayerGroup, FaBolt, FaClock } from "react-icons/fa";
import Navbar from "../Shared/Navbar";
import Footer from "../Shared/Footer";
import { useNavigate } from "react-router-dom";
import { mockPapers } from "../../data/mockPaper";

const QuizList = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeFilter, setActiveFilter] = useState("All");
  const navigate = useNavigate();

  const gadgets = [
    { icon: "💻", size: 50, x: "5%", y: "15%", rotate: [0, 15, -15, 0] },
    { icon: "📱", size: 45, x: "85%", y: "20%", rotate: [0, -20, 20, 0] },
    { icon: "🖥️", size: 55, x: "25%", y: "70%", rotate: [0, 10, -10, 0] },
    { icon: "💾", size: 50, x: "75%", y: "75%", rotate: [0, -15, 15, 0] },
    { icon: "⌨️", size: 50, x: "40%", y: "10%", rotate: [0, 10, -10, 0] },
    { icon: "🖱️", size: 35, x: "60%", y: "60%", rotate: [0, -10, 10, 0] },
    { icon: "🕹️", size: 45, x: "10%", y: "80%", rotate: [0, 20, -20, 0] },
    { icon: "📷", size: 50, x: "90%", y: "80%", rotate: [0, -15, 15, 0] },
  ];

  useEffect(() => {
    setTimeout(() => {
      setQuizzes(mockPapers);
      setLoading(false);
    }, 500);

    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const excludedCourseIds = [51, 50];
  const allOtherQuizzes = quizzes.filter(
    (quiz) => !excludedCourseIds.includes(quiz.courseId)
  );

  const categoriesFromData = Array.from(
    new Set(
      allOtherQuizzes
        .map((q) => q.category)
        .filter((c) => c && typeof c === "string")
    )
  );

  const filteredQuizzes =
    activeFilter === "All"
      ? allOtherQuizzes
      : allOtherQuizzes.filter((q) => q.category === activeFilter);

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
          <p className="text-lg text-slate-400 animate-pulse">
            Loading quizzes...
          </p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-950 text-white relative overflow-hidden">
        {/* BG blobs */}
        <div className="pointer-events-none fixed inset-0 -z-10">
          <div className="absolute -top-40 -left-32 h-72 w-72 bg-emerald-500/25 blur-3xl rounded-full" />
          <div className="absolute top-32 -right-32 h-72 w-72 bg-sky-500/25 blur-3xl rounded-full" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-64 w-[28rem] bg-indigo-500/20 blur-3xl rounded-full" />
        </div>

        {/* floating emojis */}
        <div className="fixed inset-0 -z-10">
          {gadgets.map((g, i) => (
            <motion.div
              key={i}
              style={{
                position: "absolute",
                top: g.y,
                left: g.x,
                fontSize: g.size * 1.1,
                filter: "blur(3px)",
                opacity: 0.4,
              }}
              animate={{ rotate: g.rotate }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            >
              {g.icon}
            </motion.div>
          ))}
        </div>

        {/* Hero + info strip */}
        <section className="border-b border-slate-800">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <motion.div
                initial={{ opacity: 0, y: -15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <p className="text-xs uppercase tracking-[0.3em] text-emerald-400/80 mb-2">
                  Kushal Youth · Quiz Arena
                </p>
                <h2 className="flex items-center gap-2 text-2xl sm:text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-emerald-400 via-sky-400 to-cyan-300 bg-clip-text text-transparent">
                  <FaLayerGroup className="text-emerald-300" />
                  <span>Explore & Attempt Quizzes</span>
                </h2>
                <p className="mt-3 text-xs sm:text-sm md:text-base text-slate-300 max-w-xl">
                  Subject‑wise, concept‑wise aur event‑based quizzes – MCQ format,
                  instant results, aur kuch events ke liye certificates bhi.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-slate-900/80 border border-slate-800 rounded-2xl px-4 py-3 text-xs sm:text-sm shadow-[0_12px_30px_rgba(15,23,42,0.9)] flex flex-col gap-1 min-w-[220px]"
              >
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1 text-slate-300">
                    <FaClock className="text-emerald-300" />
                    Current Time
                  </span>
                  <span className="text-[11px] text-slate-500">IST</span>
                </div>
                <p className="font-semibold text-emerald-300 text-xs sm:text-sm">
                  {currentTime.toLocaleString()}
                </p>
                <p className="text-[11px] text-slate-500">
                  Attempt quiz ek hi device se karein, back button avoid karein.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Filter strip */}
        <section className="border-b border-slate-800">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center gap-2 justify-between">
            <p className="text-[11px] sm:text-xs text-slate-400">
              Showing{" "}
              <span className="text-emerald-300 font-semibold">
                {filteredQuizzes.length}
              </span>{" "}
              quizzes {activeFilter !== "All" && <>in {activeFilter}</>}
            </p>
            <div className="flex flex-wrap gap-2 text-xs sm:text-sm">
              {["All", ...categoriesFromData].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`px-3 py-1 rounded-full border text-xs sm:text-sm transition ${
                    activeFilter === cat
                      ? "bg-emerald-500 text-white border-emerald-400 shadow-md shadow-emerald-500/40"
                      : "bg-slate-900/70 border-slate-700 text-slate-200 hover:border-emerald-400/60"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Quiz Grid */}
        <section>
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 relative">
            {filteredQuizzes.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-7">
                {filteredQuizzes.map((quiz, index) => (
                  <motion.div
                    key={quiz.courseId}
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.04, duration: 0.35 }}
                    whileHover={{ y: -8, scale: 1.02 }}
                    className="group relative"
                  >
                    {/* gradient outline */}
                    <div className="absolute -inset-[1px] bg-gradient-to-br from-emerald-400 via-sky-400 to-cyan-400 opacity-0 group-hover:opacity-80 blur-lg transition duration-500 rounded-2xl" />

                    {/* card */}
                    <div className="relative h-full bg-slate-900/85 border border-slate-800 rounded-2xl p-5 flex flex-col shadow-[0_18px_40px_rgba(15,23,42,0.9)] overflow-hidden">
                      {/* angled top strip */}
                      <div className="pointer-events-none absolute -top-10 right-0 w-40 h-24 bg-gradient-to-l from-emerald-400/40 to-transparent rotate-12 opacity-50" />

                      <div className="flex items-center justify-between mb-2 relative z-10">
                        <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-slate-950/80 border border-emerald-400/60 text-emerald-200">
                          <FaBolt className="text-emerald-300" />
                          Quiz #{quiz.courseId}
                        </span>
                        <span className="text-[11px] text-slate-400">
                          {quiz.duration || "Flexible"}
                        </span>
                      </div>

                      <h3 className="relative z-10 text-base sm:text-lg font-bold text-slate-50">
                        {quiz.title}
                      </h3>
                      <p className="relative z-10 text-xs sm:text-sm text-slate-300 mt-2 line-clamp-3">
                        {quiz.description || "No description available."}
                      </p>

                      <div className="relative z-10 mt-3 flex items-center justify-between text-[11px] sm:text-xs text-slate-400">
                        <span>
                          📘 Questions:{" "}
                          <span className="text-emerald-300 font-semibold">
                            {quiz.questions?.length || quiz.totalQuestions || 0}
                          </span>
                        </span>
                        <span>
                          {quiz.level && (
                            <>
                              Level:{" "}
                              <span className="text-sky-300 font-semibold">
                                {quiz.level}
                              </span>
                            </>
                          )}
                        </span>
                      </div>

                      {quiz.category && (
                        <p className="relative z-10 text-[11px] sm:text-xs text-slate-400 mt-1">
                          Category:{" "}
                          <span className="text-purple-300 font-semibold">
                            {quiz.category}
                          </span>
                        </p>
                      )}

                      <motion.button
                        onClick={() =>
                          navigate(`/attempting-quiz/${quiz.courseId}`)
                        }
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className="relative z-10 mt-4 w-full overflow-hidden rounded-xl bg-gradient-to-r from-emerald-500 via-sky-500 to-cyan-400 text-white py-2.5 text-sm sm:text-base font-semibold shadow-lg shadow-emerald-500/30"
                      >
                        <span className="relative z-10">🎯 Attempt Quiz</span>
                        <span className="pointer-events-none absolute inset-0 translate-x-[-120%] bg-gradient-to-r from-transparent via-white/45 to-transparent opacity-0 group-hover:opacity-100 group-hover:translate-x-[120%] transition duration-700" />
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <p className="text-slate-400 text-center">
                No quizzes available right now. Please check back later.
              </p>
            )}
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
};

export default QuizList;
