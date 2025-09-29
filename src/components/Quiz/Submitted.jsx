// src/pages/Submitted.jsx
import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle, Instagram, MessageCircle, Home } from "lucide-react";

const Submitted = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // ✅ Direct URL से आया तो Home पर redirect
    if (!location.state?.fromSubmit) {
      navigate("/", { replace: true });
    }

    // ✅ Browser back press को handle करें
    const handlePopState = () => {
      navigate("/", { replace: true });
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, [location, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-100 via-white to-green-50 p-6">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="max-w-sm w-full bg-white rounded-3xl shadow-2xl p-8 text-center space-y-6"
      >
        <CheckCircle className="w-16 h-16 text-green-600 mx-auto" />
        <h1 className="text-2xl font-bold text-gray-900">Quiz Submitted </h1>
        <p className="text-gray-600 text-sm">
          Thank you for participating! <br />
          Results will be announced soon.
        </p>

        <div className="flex justify-between items-center gap-3 mt-4">
          <a
            href="https://chat.whatsapp.com/CvpWy3AwDxuJ9jJYBEgk4j"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-full 
                       bg-green-500 text-white text-sm font-medium shadow-md 
                       hover:scale-105 hover:bg-green-600 transition"
          >
            <MessageCircle className="w-4 h-4" /> WhatsApp
          </a>
                                                      
          <a
            href="https://www.instagram.com/kushal.youth/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-full 
                       bg-gradient-to-r from-pink-500 to-purple-500 text-white text-sm font-medium shadow-md 
                       hover:scale-105 hover:from-pink-600 hover:to-purple-600 transition"
          >
            <Instagram className="w-4 h-4" /> Instagram
          </a>
        </div>

        <div className="pt-4">
          <button
            onClick={() => navigate("/")}
            className="flex items-center justify-center gap-2 px-6 py-2.5 rounded-full 
                       bg-indigo-600 text-white text-sm font-semibold shadow-md 
                       hover:scale-105 hover:bg-indigo-700 transition mx-auto"
          >
            <Home className="w-4 h-4" /> Go Home
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Submitted;
