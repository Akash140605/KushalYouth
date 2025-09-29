import React from "react";
import { motion } from "framer-motion";
import { FaSearch, FaChalkboardTeacher, FaCertificate } from "react-icons/fa";

const steps = [
  {
    icon: <FaSearch size={30} />,
    title: "Find Course",
    color: "from-blue-500 to-indigo-600",
  },
  {
    icon: <FaChalkboardTeacher size={30} />,
    title: "Book Your Seat",
    color: "from-green-500 to-teal-500",
  },
  {
    icon: <FaCertificate size={30} />,
    title: "Get Certificate",
    color: "from-orange-500 to-pink-500",
  },
];

const WorkingProcess = () => {
  return (
    <div className="bg-gray-50 py-20 px-6 md:px-12 text-center relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-200 rounded-full blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-pink-200 rounded-full blur-3xl opacity-20 animate-pulse"></div>

      {/* Heading */}
      <motion.h2
        className="text-4xl font-extrabold text-gray-800 mb-2"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Working Process for
      </motion.h2>
      <motion.h3
        className="text-4xl font-extrabold bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent mb-14"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        Join & Benefits
      </motion.h3>

      {/* Steps Flow */}
      <div className="relative max-w-5xl mx-auto">

        <div className="flex flex-col md:flex-row items-center justify-between gap-16 md:gap-0 relative z-10">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="flex flex-col items-center text-center relative w-full"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.3, duration: 0.6 }}
              whileHover={{ scale: 1.1 }}
            >
              <div
                className={`p-6 rounded-2xl shadow-xl bg-gradient-to-br ${step.color} text-white`}
              >
                {step.icon}
              </div>
              <h4 className="mt-4 text-lg font-semibold text-gray-800">
                {step.title}
              </h4>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WorkingProcess;
