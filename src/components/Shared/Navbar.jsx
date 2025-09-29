import React, { useState } from "react";
import { FaSearch, FaUserCircle, FaBars, FaTimes } from "react-icons/fa";
import { useSelector, useDispatch } from "react-redux";
import { setUser } from "../../redux/authSlice";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";  // ✅ useNavigate for routing

const Navbar = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();  // ✅ navigation hook

  // ✅ API base URL (auto handle localhost vs production)
  const API_BASE_URL = import.meta.env.VITE_API_URL || "https://kushalyouth.com/";

const handleLogout = async () => {
  try {
    const res = await fetch(
      "https://kushal-backend-y.onrender.com/api/v1/user/logout",
      {
        method: "GET",
        credentials: "include",
      }
    );

    const contentType = res.headers.get("content-type");

    if (res.ok) {
      if (contentType && contentType.includes("application/json")) {
        const data = await res.json();

        if (data.success) {
          dispatch(setUser(null));
          setShowPopup(false);
          navigate("/"); // ✅ Proper navigation
        } else {
          alert("Logout failed: " + data.message);
        }
      } else {
        const text = await res.text();
        console.warn("Expected JSON, but received:", text);
        alert("Unexpected response from server during logout.");
      }
    } else {
      const text = await res.text();
      console.error("Logout failed, status:", res.status, "Response:", text);
      alert(`Logout failed. Status: ${res.status}`);
    }
  } catch (error) {
    console.error("Error logging out:", error);
    alert("Something went wrong during logout!");
  }
};

  return (
    <header className="w-full bg-white shadow-md z-50 sticky top-0">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo */}
       {/* Logo */}
<div
  className="flex items-center gap-2 text-2xl font-bold text-blue-600 cursor-pointer"
  onClick={() => navigate("/")}   // ✅ useNavigate
>
  <img
    src="/logoky.png"
    alt="Kushal Youth Logo"
    className="w-10 h-10 rounded-full object-cover"
  />
  <span className="block">Kushal Youth</span>
</div>


        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-6 text-gray-700 font-medium">
          <Link to="/" className="hover:text-blue-600 transition">Home</Link>
          <Link to="/courses" className="hover:text-blue-600 transition">Courses</Link>
          <Link to="/quizzes" className="hover:text-blue-600 transition">Quizzes</Link>
          {/* <Link to="/gallery" className="hover:text-blue-600 transition">Gallery</Link> */}
          <Link to="/about" className="hover:text-blue-600 transition">About</Link>
          <Link to="/blog" className="hover:text-blue-600 transition">Blog</Link>
          <Link to="/contact" className="hover:text-blue-600 transition">Contact</Link>
        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          {/* Search */}
          <div className="hidden md:flex items-center bg-gray-100 px-3 py-1 rounded-full transition-all hover:bg-gray-200 hover:shadow-md">
            <FaSearch className="text-gray-500 mr-2" />
            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent outline-none text-sm w-52 focus:w-64 transition-all border-b-2 border-transparent focus:border-blue-500"
            />
          </div>

          {/* User / Auth Buttons */}
          {user ? (
            <div
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => setShowPopup(true)}
            >
              <span className="hidden sm:block font-medium text-gray-700 hover:text-blue-600 transition">
                Hi, {user.fullname || "User"}
              </span>
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt="avatar"
                  className="w-9 h-9 rounded-full border-2 border-gray-300 hover:border-blue-600 transition"
                />
              ) : (
                <FaUserCircle className="text-3xl text-gray-700 hover:text-blue-600 transition" />
              )}
            </div>
          ) : (
            <div className="hidden sm:flex gap-2">
              <Link to="/login" className="px-4 py-2 text-gray-700 font-medium hover:text-blue-600 transition">
                Login
              </Link>
              <Link
                to="/signup"
                className="px-5 py-2 bg-blue-600 text-white rounded-full shadow hover:bg-blue-700 transition"
              >
                Join Now
              </Link>
            </div>
          )}

          {/* Hamburger */}
          <button
            className="md:hidden text-2xl text-gray-700"
            onClick={() => setMenuOpen(true)}
          >
            <FaBars />
          </button>
        </div>
      </div>

      {/* ✅ Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="fixed top-0 right-0 w-3/4 max-w-sm h-full bg-white shadow-2xl p-6 flex flex-col gap-6"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3 }}
            >
              {/* Close */}
              <button
                className="absolute top-4 right-4 text-gray-600 text-2xl"
                onClick={() => setMenuOpen(false)}
              >
                <FaTimes />
              </button>

              {/* Links */}
              <nav className="flex flex-col gap-4 mt-10 text-gray-700 font-medium">
                <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
                <Link to="/courses" onClick={() => setMenuOpen(false)}>Courses</Link>
                <Link to="/quizzes" onClick={() => setMenuOpen(false)}>Quizzes</Link>
                 {/* <Link to="/gallery" onClick={() => setMenuOpen(false)}>Gallery</Link> */}
                <Link to="/about" onClick={() => setMenuOpen(false)}>About</Link>
                <Link to="/blog" onClick={() => setMenuOpen(false)}>Blog</Link>
                <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
              </nav>

              {/* Mobile Auth */}
              <div className="mt-auto flex flex-col gap-3">
                {user ? (
                  <>
                    <div className="flex items-center gap-3">
                      {user.avatar ? (
                        <img
                          src={user.avatar}
                          alt="avatar"
                          className="w-12 h-12 rounded-full border-2 border-gray-300"
                        />
                      ) : (
                        <FaUserCircle className="text-4xl text-gray-700" />
                      )}
                      <span className="font-medium">{user.fullname || "User"}</span>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="px-4 py-2 rounded-lg bg-gradient-to-r from-red-500 to-red-600 text-white font-medium shadow hover:from-red-600 hover:to-red-700 transition"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login"
                      className="w-full px-4 py-2 text-center rounded-lg border border-blue-600 text-blue-600 font-medium hover:bg-blue-50"
                    >
                      Login
                    </Link>
                    <Link
                      to="/signup"
                      className="w-full px-4 py-2 text-center rounded-lg bg-blue-600 text-white font-medium shadow hover:bg-blue-700"
                    >
                      Join Now
                    </Link>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ✅ Popup */}
      <AnimatePresence>
        {showPopup && (
          <motion.div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowPopup(false)}
          >
            <motion.div
              className="bg-white w-96 rounded-2xl shadow-2xl p-6 relative"
              initial={{ scale: 0.8, opacity: 0, y: -50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: -50 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute top-3 right-3 text-gray-500 hover:text-red-500 text-xl"
                onClick={() => setShowPopup(false)}
              >
                ✖
              </button>

              <div className="text-center mb-5">
                {user?.avatar ? (
                  <img
                    src={user.avatar}
                    alt="avatar"
                    className="w-20 h-20 mx-auto rounded-full border-4 border-blue-500 shadow-md"
                  />
                ) : (
                  <FaUserCircle className="text-6xl text-gray-600 mx-auto" />
                )}
                <h2 className="mt-3 text-xl font-bold text-gray-800">
                  Hi, {user?.fullname || "User"}
                </h2>
                <p className="text-sm text-gray-500">Welcome back 🚀</p>
              </div>

              <div className="space-y-4">
                <Link
                  to="/attempted-quizzes"
                  className="block w-full text-center px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 text-white font-medium shadow hover:from-blue-600 hover:to-blue-700 transition"
                >
                  Attempted Quizzes
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full px-4 py-2 rounded-lg bg-gradient-to-r from-red-500 to-red-600 text-white font-medium shadow hover:from-red-600 hover:to-red-700 transition"
                >
                  Logout
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
