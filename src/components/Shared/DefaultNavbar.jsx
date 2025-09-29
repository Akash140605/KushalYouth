import React from "react";
import { motion } from "framer-motion";
import { FaSearch } from "react-icons/fa";

const DefaultNavbar = () => {
  const user = {
    name: "Yatendra",
    avatar:
      "https://i.pravatar.cc/50?img=12", // ✅ Example DP (API se ya DB se aayega future me)
  };

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg px-6 py-3 flex justify-between items-center sticky top-0 z-50"
    >
      {/* Website Name */}
      <h1 className="text-2xl font-bold text-white tracking-wide cursor-pointer">
        Kusalyouth
      </h1>

      {/* Search Bar */}
      <div className="flex-1 max-w-md mx-6 hidden sm:flex">
        <div className="relative w-full">
          <input
            type="text"
            placeholder="Search..."
            className="w-full rounded-full px-4 py-2 pr-10 text-gray-700 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
          <FaSearch className="absolute right-3 top-2.5 text-gray-500 cursor-pointer" />
        </div>
      </div>

      {/* Right Section (User Info) */}
      <div className="flex items-center gap-4">
        <span className="text-white font-medium hidden sm:block">
          Hi, {user.name}
        </span>
        <motion.img
          whileHover={{ scale: 1.1 }}
          className="w-10 h-10 rounded-full border-2 border-white cursor-pointer"
          src={user.avatar}
          alt="User Avatar"
        />
      </div>
    </motion.nav>
  );
};

export default DefaultNavbar;
