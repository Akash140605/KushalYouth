import React from "react";
import { motion } from "framer-motion";
import Navbar from "../Shared/Navbar";
import Footer from "../Shared/Footer";

const blogPosts = [
  {
    id: 1,
    title: "Effective Time Management Tips for Students",
    desc: "Discover proven strategies to balance study, revision, and relaxation for better academic performance.",
    author: "Yatendra Singh",
    date: "August 15, 2025",
  },
  {
    id: 2,
    title: "Best Programming Languages to Learn in 2025",
    desc: "Explore the top programming languages every student should focus on to stay ahead in the tech industry.",
    author: "John Doe",
    date: "August 12, 2025",
  },
  {
    id: 3,
    title: "Top 7 Exam Preparation Techniques",
    desc: "Learn effective preparation techniques like active recall, spaced repetition, and note-taking for scoring high in exams.",
    author: "Sarah Lee",
    date: "August 8, 2025",
  },
  {
    id: 4,
    title: "How to Stay Focused While Studying",
    desc: "Practical tips to improve concentration, avoid distractions, and boost productivity during study sessions.",
    author: "Ankit Sharma",
    date: "August 5, 2025",
  },
  {
    id: 5,
    title: "Top Free Resources for Competitive Exam Preparation",
    desc: "Check out the best free online platforms, websites, and apps to prepare for government and competitive exams.",
    author: "Priya Verma",
    date: "August 2, 2025",
  },
  {
    id: 6,
    title: "The Importance of Daily Reading Habits",
    desc: "Understand how reading books, articles, and research papers daily can improve knowledge and vocabulary.",
    author: "Rahul Mehta",
    date: "July 30, 2025",
  },
];

const Blog = () => {
  return (
    <>
      <Navbar />
      <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 min-h-screen py-16 px-4 sm:px-6 md:px-10 font-inter">
        {/* Header */}
        <motion.div
          className="text-center mb-14 sm:mb-20"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-4">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent animate-pulse drop-shadow-lg">
              Student Blog
            </span>
          </h1>
          <p className="text-gray-700 max-w-2xl sm:max-w-3xl mx-auto text-base sm:text-lg md:text-xl leading-relaxed px-2">
            Stay updated with{" "}
            <span className="font-semibold text-blue-600">
              study tips, resources,
            </span>{" "}
            and guides to grow your learning and career 🚀
          </p>
        </motion.div>

        {/* Blog Cards */}
        <div className="max-w-7xl mx-auto grid gap-8 sm:gap-12 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post, index) => (
            <motion.div
              key={post.id}
              className="bg-white/80 backdrop-blur-lg shadow-xl rounded-2xl overflow-hidden border border-gray-200 hover:shadow-2xl hover:border-blue-200 transition transform group relative"
              whileHover={{ y: -10, scale: 1.02 }}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              {/* Blog Image */}
              <div className="relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition"></div>
              </div>

              {/* Content */}
              <div className="p-5 sm:p-6">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition">
                  {post.title}
                </h2>
                <p className="text-gray-600 text-sm sm:text-base mb-4 line-clamp-3">
                  {post.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Blog;
