import React from "react";
import { motion } from "framer-motion";
import Navbar from "../Shared/Navbar";
import Footer from "../Shared/Footer";
import {
  FaUsers,
  FaBullseye,
  FaGlobe,
  FaRocket,
  FaCrown,
  FaCode,
} from "react-icons/fa";
import p1 from "../../assets/akas.jpg";
import p2 from "../../assets/yatend.jpeg";
import p3 from "../../assets/abhi.jpg";

const About = () => {
  const teamMembers = [
    {
      name: "Akash Gupta",
      role: "Founder & CEO",
      image: p1,
      desc: `B-Tech CSIT 4th Year Student`,
      icon: <FaCrown className="text-yellow-500 text-xl mr-2" />,
    },
    {
      name: "Yatendra Singh",
      role: "Co-Founder & CTO",
      image: p2,
      desc: `B-Tech CSIT 4th Year Student`,
      icon: <FaCode className="text-blue-500 text-xl mr-2" />,
    },
    {
      name: "Abhishek Kumar",
      role: "Content Manager",
      image: p3,
      desc: `B-Tech CSIT 4th Year Student”`,
      icon: null,
    },
  ];

  return (
    <>
      <Navbar />
      <div className="w-full bg-gray-50 min-h-screen font-inter">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20 md:py-28 px-6 text-center relative overflow-hidden">
          <motion.h1
            className="text-4xl md:text-6xl font-extrabold mb-4 md:mb-6 tracking-wide drop-shadow-lg leading-tight"
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
          >
            About <span className="text-yellow-300">Kushal Youth</span>
          </motion.h1>
          <motion.p
            className="max-w-2xl mx-auto text-base md:text-xl opacity-90 leading-relaxed px-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Empowering youth with{" "}
            <span className="text-yellow-200">knowledge</span>,
            <span className="text-pink-200"> skills</span>, and
            <span className="text-green-200"> opportunities</span> to build a
            brighter future.
          </motion.p>
          <FaRocket className="absolute hidden md:block text-white/10 text-[200px] md:text-[250px] -right-8 md:-right-12 top-10 rotate-12 animate-pulse" />
        </section>

        {/* Mission & Vision */}
        <section className="max-w-7xl mx-auto py-16 md:py-24 px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          <motion.div
            className="bg-white/80 backdrop-blur-lg border border-gray-200 shadow-xl p-6 sm:p-10 rounded-2xl hover:shadow-2xl transition group"
            whileHover={{ scale: 1.02 }}
          >
            <FaBullseye className="text-blue-600 text-4xl md:text-5xl mb-4 md:mb-6 group-hover:scale-110 transition-transform" />
            <h2 className="text-2xl md:text-3xl font-bold text-blue-700 mb-3 md:mb-4">
              🎯 Our Mission
            </h2>
            <p className="text-gray-600 leading-relaxed text-base md:text-lg">
              To provide{" "}
              <span className="font-semibold text-blue-600">
                high-quality courses
              </span>
              , engaging quizzes, and mentorship to help learners achieve their
              goals. We aim to make learning{" "}
              <span className="italic">interactive, accessible, and fun</span>.
            </p>
          </motion.div>

          <motion.div
            className="bg-white/80 backdrop-blur-lg border border-gray-200 shadow-xl p-6 sm:p-10 rounded-2xl hover:shadow-2xl transition group"
            whileHover={{ scale: 1.02 }}
          >
            <FaGlobe className="text-purple-600 text-4xl md:text-5xl mb-4 md:mb-6 group-hover:scale-110 transition-transform" />
            <h2 className="text-2xl md:text-3xl font-bold text-purple-700 mb-3 md:mb-4">
              🌍 Our Vision
            </h2>
            <p className="text-gray-600 leading-relaxed text-base md:text-lg">
              We envision a world where every learner has access to the{" "}
              <span className="text-purple-600 font-semibold">
                right knowledge
              </span>
              ,<span className="text-purple-500 font-semibold"> guidance</span>,
              and
              <span className="text-purple-400 font-semibold">
                {" "}
                resources
              </span>{" "}
              to build meaningful careers and make a global impact.
            </p>
          </motion.div>
        </section>

        {/* Team Section */}
        <section className="bg-gradient-to-r from-gray-100 via-gray-50 to-gray-200 py-16 md:py-24 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold text-blue-700 mb-10 md:mb-14 drop-shadow">
              Meet Our Team
            </h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-12">
              {teamMembers.map((member, index) => (
                <motion.div
                  key={index}
                  className="bg-white shadow-lg p-6 sm:p-8 hover:shadow-2xl transition relative group"
                  whileHover={{ y: -8 }}
                >
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-28 h-28 sm:w-32 sm:h-32 mx-auto rounded-full shadow-md object-cover border-4 border-white"
                  />
                  <h3 className="mt-4 sm:mt-6 text-lg md:text-xl font-bold text-gray-800 flex items-center justify-center">
                    {member.name}
                  </h3>
                  <p className="text-blue-600 font-semibold text-sm md:text-base mb-3 tracking-wide uppercase">
                    {member.role}
                  </p>
                  <p className="text-gray-600 italic text-sm md:text-base leading-relaxed">
                    {member.desc}
                  </p>
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 text-center bg-white relative overflow-hidden px-4">
          <motion.h2
            className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 text-gray-800 leading-snug"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Ready to Start Learning?
          </motion.h2>
          <motion.p
            className="text-gray-600 mb-8 md:mb-10 text-base md:text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Join <span className="text-blue-600 font-semibold">Kusalyouth</span>{" "}
            today and unlock courses, quizzes, and mentorship designed to level
            up your career.
          </motion.p>
          <motion.a
            whileHover={{ scale: 1.1 }}
            href="/register"
            className="px-8 md:px-10 py-3 md:py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium text-base md:text-lg rounded-full shadow-lg hover:shadow-2xl transition"
          >
            Join Now 
          </motion.a>
          <FaUsers className="absolute hidden md:block text-gray-200/50 text-[200px] md:text-[220px] -left-8 md:-left-10 bottom-0 animate-pulse" />
        </section>
      </div>
      <Footer />
    </>
  );
};

export default About;
