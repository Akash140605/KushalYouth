// src/pages/QuizList.jsx
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaLayerGroup } from "react-icons/fa";
import Navbar from "../Shared/Navbar";
import Footer from "../Shared/Footer";
import { useNavigate } from "react-router-dom";
import { mockPapers } from "../../data/mockPaper";
import EngineeringDayBanner from "../DirectQuizRegistration/EngineeringDayBanner";
import HindiDiwasQuizBanner from "../HindiDiwas/HindiDiwasQuizBanner";

const QuizList = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());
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

  // IDs of special quizzes to exclude from "All Quizzes"
  const excludedCourseIds = [35, 36]; // Example: 35 = Engineering Day, 36 = Hindi Diwas

  const allOtherQuizzes = quizzes.filter(
    (quiz) => !excludedCourseIds.includes(quiz.courseId)
  );

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="flex items-center justify-center h-screen">
          <p className="text-lg text-gray-500 animate-pulse">
            Loading quizzes...
          </p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="fixed inset-0 -z-10">
        {gadgets.map((g, i) => (
          <motion.div
            key={i}
            style={{
              position: "absolute",
              top: g.y,
              left: g.x,
              fontSize: g.size * 1.2,
              filter: "blur(4px)",
              opacity: 0.6,
            }}
            animate={{ rotate: g.rotate }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          >
            {g.icon}
          </motion.div>
        ))}
      </div>

      {/* Special Quiz Banners */}
    
      <EngineeringDayBanner />
     
   <HindiDiwasQuizBanner />
      {/* All Other Quizzes */}
      <div className="max-w-6xl mx-auto p-4 md:p-8 space-y-12 font-sans relative">
        <h2 className="text-3xl font-bold mb-6 text-gray-800 flex items-center gap-2">
          <FaLayerGroup className="text-blue-500" /> All Quizzes
        </h2>

        {allOtherQuizzes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allOtherQuizzes.map((quiz) => (
              <motion.div
                key={quiz.courseId}
                className="relative bg-gradient-to-tr from-blue-100 via-blue-50 to-blue-200 p-5 shadow-lg border border-white/20 hover:shadow-2xl hover:scale-105 transition-all duration-300"
                whileHover={{ scale: 1.03 }}
              >
                <h3 className="text-xl font-bold text-gray-900">{quiz.title}</h3>
                <p className="text-gray-700 mt-1 line-clamp-2 text-sm">
                  {quiz.description || "No description available"}
                </p>
                <p className="text-sm mt-2 text-gray-500">
                  📘 Total Questions: {quiz.questions?.length || quiz.totalQuestions || 0}
                </p>
                <div className="mt-4">
                  <button
                    onClick={() => navigate(`/attempting-quiz/${quiz.courseId}`)}
                    className="w-full px-5 py-2 bg-blue-500 text-white font-semibold shadow-md hover:bg-blue-600 hover:scale-105 transition-all"
                  >
                    🎯 Attempt Quiz
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No quizzes available</p>
        )}
      </div>

      <Footer />
    </>
  );
};

export default QuizList;
