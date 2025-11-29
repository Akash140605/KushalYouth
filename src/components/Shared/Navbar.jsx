// src/components/Shared/Navbar.jsx
import React, { useState } from "react";
import {
  FaUserCircle,
  FaBars,
  FaTimes,
  FaWhatsapp,
} from "react-icons/fa";
import { useSelector, useDispatch } from "react-redux";
import { setUser } from "../../redux/authSlice";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const API_BASE_URL =
    import.meta.env.VITE_API_URL || "https://kushalyouth.com/";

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
            setMenuOpen(false);
            navigate("/");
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
        console.error(
          "Logout failed, status:",
          res.status,
          "Response:",
          text
        );
        alert(`Logout failed. Status: ${res.status}`);
      }
    } catch (error) {
      console.error("Error logging out:", error);
      alert("Something went wrong during logout!");
    }
  };

  return (
    <header className="w-full sticky top-0 z-50 bg-slate-950/95 backdrop-blur-md border-b border-slate-800/80">
      <div className="w-full px-3 sm:px-4 lg:px-8 py-3 flex items-center justify-between gap-4">
        {/* Logo + brand (mobile + desktop) */}
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => navigate("/")}
        >
          <img
            src="/logoky.png"
            alt="Kushal Youth Logo"
            className="w-9 h-9 rounded-full object-cover shadow-sm border border-slate-700"
          />
          <span className="text-slate-100 text-sm sm:text-base font-semibold tracking-wide">
            Kushal Youth
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-6 text-sm font-medium">
          {[
            { to: "/", label: "Home" },
            { to: "/courses", label: "Courses" },
            { to: "/quizzes", label: "Quizzes" },
            { to: "/about", label: "About" },
            { to: "/blog", label: "Blog" },
            { to: "/contact", label: "Contact" },
          ].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-slate-300 hover:text-emerald-300 transition"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-3 md:gap-4">
          {/* WhatsApp desktop button (replaces search) */}
          <a
            href="https://chat.whatsapp.com/GkKDb1xXc581zzCfNeLgyo"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/70 bg-emerald-500/10 text-emerald-300 text-xs font-medium hover:bg-emerald-500/20 hover:text-emerald-100 transition"
          >
            <FaWhatsapp className="text-lg" />
            <span>Join WhatsApp</span>
          </a>

          {/* Auth */}
          {user ? (
            <button
              type="button"
              onClick={() => setShowPopup(true)}
              className="flex items-center gap-2"
            >
              <span className="hidden sm:block text-xs md:text-sm font-medium text-slate-200 hover:text-emerald-300 transition">
                Hi, {user.fullname || "User"}
              </span>
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt="avatar"
                  className="w-9 h-9 rounded-full border-2 border-slate-600 hover:border-emerald-400 transition"
                />
              ) : (
                <FaUserCircle className="text-3xl text-slate-300 hover:text-emerald-300 transition" />
              )}
            </button>
          ) : (
            <div className="hidden sm:flex gap-2">
              <Link
                to="/login"
                className="px-4 py-1.5 text-xs md:text-sm text-slate-200 font-medium hover:text-emerald-300 transition"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="px-5 py-1.5 text-xs md:text-sm bg-emerald-500 text-slate-950 rounded-full shadow hover:bg-emerald-400 transition font-semibold"
              >
                Join Now
              </Link>
            </div>
          )}

          {/* Mobile menu icon */}
          <button
            className="md:hidden text-2xl text-slate-200"
            onClick={() => setMenuOpen(true)}
          >
            <FaBars />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Right side drawer panel - light / whitish */}
            <motion.div
              className="absolute top-0 right-0 h-full w-4/5 max-w-xs bg-white text-slate-900 shadow-2xl border-l border-slate-200 flex flex-col"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3 }}
            >
              {/* Drawer header with logo + profile */}
              <div className="flex items-center justify-between px-4 bg-white pt-4 pb-3 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <img
                    src="/logoky.png"
                    alt="Kushal Youth Logo"
                    className="w-9 h-9 rounded-full object-cover border border-slate-300"
                  />
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold tracking-wide">
                      Kushal Youth
                    </span>
                    {user && (
                      <span className="text-[11px] text-slate-500">
                        {user.fullname || "User"}
                      </span>
                    )}
                  </div>
                </div>
                <button
                  className="text-slate-500 text-2xl hover:text-emerald-500"
                  onClick={() => setMenuOpen(false)}
                >
                  <FaTimes />
                </button>
              </div>

              {/* Mobile nav links */}
              <nav className="flex bg-white flex-col gap-2 mt-4 px-4 text-sm font-medium">
                {[
                  { to: "/", label: "Home" },
                  { to: "/courses", label: "Courses" },
                  { to: "/quizzes", label: "Quizzes" },
                  { to: "/about", label: "About" },
                  { to: "/blog", label: "Blog" },
                  { to: "/contact", label: "Contact" },
                ].map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMenuOpen(false)}
                    className="py-2 px-2 rounded-lg hover:bg-emerald-50 hover:text-emerald-600 transition"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              {/* Divider */}
              <div className="mt-4 mx-4 border-t border-slate-200" />

              {/* Mobile auth + WhatsApp section */}
              <div className="mt-3 px-4 pb-6 bg-white flex flex-col gap-3">
                {/* WhatsApp button (common for both states) */}
                <a
                  href="https://chat.whatsapp.com/GkKDb1xXc581zzCfNeLgyo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full px-4 py-2 rounded-lg border border-emerald-500 text-emerald-600 font-medium flex items-center justify-center gap-2 hover:bg-emerald-50"
                >
                  <FaWhatsapp className="text-lg" />
                  <span>Join WhatsApp Group</span>
                </a>

                {user ? (
                  <>
                    <div className="flex items-center gap-3">
                      {user.avatar ? (
                        <img
                          src={user.avatar}
                          alt="avatar"
                          className="w-11 h-11 rounded-full border-2 border-slate-300"
                        />
                      ) : (
                        <FaUserCircle className="text-4xl text-slate-500" />
                      )}
                      <div className="flex flex-col">
                        <span className="font-semibold">
                          {user.fullname || "User"}
                        </span>
                        <span className="text-xs text-slate-500">
                          Logged in
                        </span>
                      </div>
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
                      onClick={() => setMenuOpen(false)}
                      className="w-full px-4 py-2 text-center rounded-lg border border-slate-300 text-slate-700 font-medium hover:bg-slate-50"
                    >
                      Login
                    </Link>
                    <Link
                      to="/signup"
                      onClick={() => setMenuOpen(false)}
                      className="w-full px-4 py-2 text-center rounded-lg bg-emerald-500 text-white font-medium shadow hover:bg-emerald-400"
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

      {/* User popup (desktop/mobile) */}
      <AnimatePresence>
        {showPopup && (
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[80]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowPopup(false)}
          >
            <motion.div
              className="bg-slate-900 w-96 max-w-full rounded-2xl shadow-2xl p-6 relative border border-slate-700"
              initial={{ scale: 0.85, opacity: 0, y: -30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: -30 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute top-3 right-3 text-slate-400 hover:text-red-400 text-xl"
                onClick={() => setShowPopup(false)}
              >
                ✖
              </button>

              <div className="text-center mb-5">
                {user?.avatar ? (
                  <img
                    src={user.avatar}
                    alt="avatar"
                    className="w-20 h-20 mx-auto rounded-full border-4 border-emerald-400 shadow-md"
                  />
                ) : (
                  <FaUserCircle className="text-6xl text-slate-300 mx-auto" />
                )}
                <h2 className="mt-3 text-xl font-bold text-slate-50">
                  Hi, {user?.fullname || "User"}
                </h2>
                <p className="text-sm text-slate-400">Welcome back 🚀</p>
              </div>

              <div className="space-y-4">
                <Link
                  to="/attempted-quizzes"
                  onClick={() => setShowPopup(false)}
                  className="block w-full text-center px-4 py-2 rounded-lg bg-gradient-to-r from-emerald-400 to-sky-500 text-slate-950 font-medium shadow hover:from-emerald-300 hover:to-sky-400 transition"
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
