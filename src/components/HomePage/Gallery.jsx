import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../Shared/Navbar";
import Footer from "../Shared/Footer";
import p1 from "../../assets/pic.jpg";
import p2 from "../../assets/pic1.jpeg";


const galleryData = [
  { id: 1, src: p1, title: "IT Workshop 2024", category: "Event" },
  { id: 2, src: p2, title: "Coding Competition", category: "Skill" },
];

const categories = ["All", "Event", "Work", "Skill"];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredData =
    activeCategory === "All"
      ? galleryData
      : galleryData.filter((item) => item.category === activeCategory);

  return (
    <>
      <Navbar />
      <div className="bg-[#111] text-white min-h-screen py-16 px-6">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 uppercase tracking-widest">
          Gallery
        </h2>
        <p className="text-center text-gray-400 mb-10">
          Explore our events, activities, and achievements
        </p>

        {/* Category Buttons */}
        <div className="flex justify-center space-x-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`px-6 py-2 rounded-full font-medium transition ${
                activeCategory === cat
                  ? "bg-pink-600 text-white shadow-lg"
                  : "bg-gray-800 hover:bg-pink-500 hover:text-white"
              }`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
        >
          <AnimatePresence>
            {filteredData.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="bg-white p-3 shadow-2xl rounded-md hover:scale-105 transition cursor-pointer"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-64 object-cover border-8 border-white shadow-xl"
                />
                <h3 className="text-center text-black font-semibold py-2">
                  {item.title}
                </h3>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
      <Footer />
    </>
  );
};

export default Gallery;
