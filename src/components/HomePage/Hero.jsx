// src/components/Hero.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes } from "react-icons/fa";
import { useNavigate, Link } from "react-router-dom";
import po from "../../assets/poco.jpg";
import popo from "../../assets/picw.avif";

const carouselImages = [po, popo];

const Hero = () => {
  const navigate = useNavigate();
  const [showBanner, setShowBanner] = useState(true);
  const [currentImage, setCurrentImage] = useState(0);
  const [currentTime, setCurrentTime] = useState(new Date());

  const quizStartTime = new Date("2025-09-14T11:00:00"); // Quiz start time

  // Carousel effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % carouselImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Current time update
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const remainingSeconds = Math.max(
    0,
    Math.floor((quizStartTime - currentTime) / 1000)
  );

  // Auto-hide banner when countdown ends
  useEffect(() => {
    if (remainingSeconds <= 0) {
      setShowBanner(false);
    }
  }, [remainingSeconds]);

  const formatTime = (secs) => {
    const hours = String(Math.floor(secs / 3600)).padStart(2, "0");
    const minutes = String(Math.floor((secs % 3600) / 60)).padStart(2, "0");
    const seconds = String(secs % 60).padStart(2, "0");
    return `${hours}:${minutes}:${seconds}`;
  };

  const handleStartQuiz = () => navigate("/quizzes");

  return (
    <section className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Carousel Background */}
      {carouselImages.map((img, idx) => (
        <img
          key={idx}
          src={img}
          alt={`Banner ${idx + 1}`}
          className={`absolute w-full h-full object-cover transition-opacity duration-1000 ${
            idx === currentImage ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      <div className="absolute inset-0 bg-black/20 z-10"></div>

      {/* Quiz Starting Banner */}
      <AnimatePresence>
        {showBanner && (
          <motion.div
            className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4 overflow-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="relative bg-white rounded-2xl shadow-2xl p-6 max-w-md w-full"
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              transition={{ duration: 0.4, type: "spring" }}
            >
              <button
                onClick={() => setShowBanner(false)}
                className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
              >
                <FaTimes size={20} />
              </button>

              <h2 className="text-2xl font-extrabold text-blue-600 mb-4 text-center">
                🔥 Hindi Quiz Starting Soon!
              </h2>

              <p className="text-center text-gray-700 mb-4">
                Time left to start:
              </p>

              <p className="text-center text-3xl font-mono font-bold text-red-600 mb-6">
                {formatTime(remainingSeconds)}
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                {/* Start Quiz button */}
                <button
                  onClick={handleStartQuiz}
                  disabled={remainingSeconds > 0}
                  className={`flex-1 px-4 py-3 font-bold rounded-xl shadow-md transition ${
                    remainingSeconds > 0
                      ? "bg-gray-400 text-gray-700 cursor-not-allowed"
                      : "bg-blue-600 text-white hover:bg-blue-700"
                  }`}
                >
                  {remainingSeconds > 0 ? "Coming Soon" : "Start Quiz"}
                </button>

                {/* Always active Go to Quizzes button */}
                <button
                  onClick={() => navigate("/quizzes")}
                  className="flex-1 px-4 py-3 font-bold rounded-xl shadow-md bg-green-600 text-white hover:bg-green-700 transition"
                >
                  Go to Quizzes
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Main Content */}
      <div className="relative z-20 max-w-6xl mx-auto text-center px-4 sm:px-6">
        <h1 className="text-3xl sm:text-5xl md:text-7xl font-extrabold leading-snug sm:leading-tight text-white">
          Empowering Students with{" "}
          <span className="bg-gradient-to-r from-blue-500 to-indigo-600 text-transparent bg-clip-text">
            Vocational Skills
          </span>{" "}
          &{" "}
          <span className="bg-gradient-to-r from-green-500 to-blue-400 text-transparent bg-clip-text">
            Quiz Competitions
          </span>
        </h1>

        <p className="mt-4 sm:mt-6 text-sm sm:text-lg md:text-xl max-w-2xl mx-auto text-white/90">
          Learn industry-relevant vocational courses and test your knowledge
          with exciting quiz competitions designed for students.
        </p>

        <div className="mt-6 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          <Link
            to="/courses"
            className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-full shadow-lg text-sm sm:text-lg font-semibold hover:scale-105 transition flex items-center justify-center gap-2"
          >
            Explore Courses
          </Link>
          <Link
            to="/quizzes"
            className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-full shadow-lg text-sm sm:text-lg font-semibold hover:scale-105 transition flex items-center justify-center gap-2"
          >
            Join Quiz
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
