// src/pages/ComingSoonPage.jsx
import React from "react";
import { motion } from "framer-motion";
import { FaTools, FaHourglassHalf, FaRocket } from "react-icons/fa";
import Navbar from "../Shared/Navbar";
import Footer from "../Shared/Footer";

const ComingSoonPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-white to-blue-100">
      <Navbar />

      {/* Main Section */}
      <div className="flex-1 flex flex-col items-center justify-center text-center px-6 py-20 relative overflow-hidden">
        {/* Background Blobs */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-blue-300 rounded-full blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-300 rounded-full blur-3xl opacity-20 animate-pulse"></div>

        {/* Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-yellow-400 to-orange-500 p-6 rounded-full shadow-lg mb-8"
        >
          <FaTools className="text-white text-5xl animate-spin-slow" />
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl sm:text-6xl font-extrabold text-gray-800 mb-4"
        >
          Courses Coming Soon 🚀
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-lg text-gray-600 max-w-2xl mx-auto mb-8"
        >
          Our team is working hard to create high-quality courses for you.  
          <span className="font-semibold text-blue-600">
            Stay tuned, new learning journeys are launching very soon!
          </span>
        </motion.p>

        {/* Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-full shadow-lg font-semibold"
        >
          Notify Me 📩
        </motion.button>

        {/* Floating Rocket */}
        <motion.div
          className="absolute bottom-12 right-12 text-6xl text-blue-500"
          animate={{ y: [0, -20, 0] }}
          transition={{ repeat: Infinity, duration: 3 }}
        >
          <FaRocket />
        </motion.div>

        {/* Floating Hourglass */}
        <motion.div
          className="absolute top-12 left-12 text-5xl text-orange-400"
          animate={{ rotate: [0, 360] }}
          transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
        >
          <FaHourglassHalf />
        </motion.div>
      </div>

      <Footer />
    </div>
  );
};

export default ComingSoonPage;
