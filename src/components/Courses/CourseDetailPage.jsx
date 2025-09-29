// src/pages/CoursePage.jsx
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { courses } from "../../data/courses";
import { motion } from "framer-motion";

const CoursePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const course = courses.find((c) => c.id.toString() === id);

  if (!course)
    return (
      <p className="text-center text-red-500 mt-10 font-semibold text-lg">
        Course not found.
      </p>
    );

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center bg-white shadow-xl p-6 rounded-xl relative overflow-hidden"
      >
        {/* Coming Soon Badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="absolute top-4 right-4 bg-gradient-to-r from-orange-500 to-pink-500 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-lg"
        >
          🚀 Coming Soon
        </motion.div>

        {/* Course Image */}
        <motion.img
          src={course.image}
          alt={course.title}
          className="w-full h-auto rounded-lg object-cover shadow-md"
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        />

        {/* Course Details */}
        <div>
          <motion.h1
            className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4"
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {course.title}
          </motion.h1>

          <p className="text-lg text-gray-600 mb-3">{course.description}</p>
          <p className="text-md text-blue-600 mb-6 font-medium">
            Instructor: {course.instructor}
          </p>

          {/* Info Section */}
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-md mb-6">
            <p className="text-yellow-700 font-medium">
              ⚡ This course content is currently under development.  
              Our team is working hard to bring you engaging lessons & practical projects.  
              Stay tuned!
            </p>
          </div>

          <motion.button
            onClick={() => navigate(`/test/${course.id}`)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-[#0f2c3f] hover:bg-[#143d56] text-white px-6 py-3 rounded-md shadow-md transition"
          >
            Take Sample Quiz
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default CoursePage;
