import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setUser } from "../../redux/authSlice";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

// Icons
import { FaEnvelope, FaLock } from "react-icons/fa";

// Animations
import { motion } from "framer-motion";

// Toast Notifications
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const TravelLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation(); // ✅ to check if redirect needed

  // ------------------ Handle Login ------------------
  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.warning("Please fill in all fields", { position: "top-center" });
      return;
    }

    setLoading(true);
    try {
      const { data } = await axios.post(
      "https://kushal-backend-y.onrender.com/api/v1/user/login" /* "https://kushal-backend-y-sand.vercel.app/api/v1/user/login"*/,
        { email, password },
        { withCredentials: true }
      );

      if (data.success) {
        toast.success("Login Successful 🎉", {
          position: "top-center",
          autoClose: 1200,
        });

        dispatch(setUser(data.user));

        // ✅ Check if redirected from quiz registration
        const redirectPath = location.state?.redirectTo || "/";
        const quizSchedule = location.state?.quizSchedule || null;

        setTimeout(() => {
          if (quizSchedule) {
            // Agar quizSchedule aaya hai → registration page pe bhejna
            navigate(redirectPath, { state: { quizSchedule } });
          } else {
            // Normal case → home page
            navigate(redirectPath);
          }
        }, 1200);
      } else {
        toast.error(data.message || "Login failed", { position: "top-center" });
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong.", {
        position: "top-center",
      });
    } finally {
      setLoading(false);
    }
  };
//   const handleLogin = async (e) => {
//   e.preventDefault();

//   if (!email || !password) {
//     toast.warning("Please fill in all fields", { position: "top-center" });
//     return;
//   }

//   setLoading(true);
//   try {
//     const { data } = await axios.post(
//       "http://localhost:4000/api/v1/user/login",
//       { email, password } // ❌ no withCredentials needed
//     );

//     if (data.success) {
//       // ✅ Save token to localStorage
//       localStorage.setItem("token", data.token);

//       toast.success("Login Successful 🎉", {
//         position: "top-center",
//         autoClose: 1500,
//       });

//       dispatch(setUser(data.user));
//       setTimeout(() => navigate("/"), 1500);
//     } else {
//       toast.error(data.message || "Login failed", { position: "top-center" });
//     }
//   } catch (error) {
//     toast.error(error.response?.data?.message || "Something went wrong.", {
//       position: "top-center",
//     });
//   } finally {
//     setLoading(false);
//   }
// };

  // ------------------ Animations ------------------
  const containerVariants = {
    hidden: { opacity: 0, y: -40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  const inputVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2 },
    }),
  };

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black relative overflow-hidden px-4">
        {/* Floating Gradient Circles */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute w-72 h-72 bg-indigo-700/20 rounded-full top-10 left-10 blur-3xl"
        ></motion.div>
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, delay: 0.3 }}
          className="absolute w-96 h-96 bg-purple-600/20 rounded-full bottom-10 right-10 blur-3xl"
        ></motion.div>

        {/* Login Card */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full max-w-md bg-black/40 backdrop-blur-xl shadow-xl rounded-2xl p-8 border border-gray-700 relative z-10"
        >
          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-extrabold text-center text-gray-100 drop-shadow"
          >
            Welcome Back 👋
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-gray-400 text-center mt-2 mb-8 text-sm"
          >
            Login with your credentials
          </motion.p>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-5">
            {/* Email */}
            <motion.div
              custom={1}
              variants={inputVariants}
              initial="hidden"
              animate="visible"
              className="relative"
            >
              <FaEnvelope className="absolute top-3 left-3 text-gray-500 text-lg" />
              <input
                type="email"
                placeholder="Email address"
                className="w-full bg-gray-900/60 text-gray-100 placeholder-gray-500 border border-gray-600 pl-10 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </motion.div>

            {/* Password */}
            <motion.div
              custom={2}
              variants={inputVariants}
              initial="hidden"
              animate="visible"
              className="relative"
            >
              <FaLock className="absolute top-3 left-3 text-gray-500 text-lg" />
              <input
                type="password"
                placeholder="Password"
                className="w-full bg-gray-900/60 text-gray-100 placeholder-gray-500 border border-gray-600 pl-10 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </motion.div>

            {/* Forgot Password */}
            {/* <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-right text-xs text-indigo-400 hover:underline cursor-pointer"
            >
              Forgot your password?
            </motion.div> */}

            {/* Login Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              disabled={loading}
              className={`w-full ${
                loading
                  ? "bg-gradient-to-r from-gray-600 to-gray-500"
                  : "bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
              } text-white font-bold py-3 rounded-lg shadow-lg transition duration-300`}
            >
              {loading ? "Logging in..." : "Login"}
            </motion.button>
          </form>

          {/* Register Link */}
          <p className="text-xs text-center text-gray-400 mt-6">
            Don’t have an account?{" "}
            <span
              onClick={() => navigate("/signup")}
              className="text-indigo-400 font-semibold hover:underline cursor-pointer"
            >
              Register Now
            </span>
          </p>
        </motion.div>
      </div>

      <ToastContainer />
    </>
  );
};

export default TravelLogin;
