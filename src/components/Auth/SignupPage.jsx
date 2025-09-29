import React, { useState } from "react";
import axios from "axios";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaPhone,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const API_URL = /*"https://kushal-backend-y-sand.vercel.app/api/v1/user/register" */ "https://kushal-backend-y.onrender.com/api/v1/user/register";

const Signup = () => {
  // ------------------ State ------------------
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    number: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const navigate = useNavigate();

  // ------------------ Handlers ------------------
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Form Validation
  const validateForm = () => {
    if (!formData.name.trim()) {
      toast.error("Full Name is required", { position: "top-center" });
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      toast.error("Please enter a valid email address", {
        position: "top-center",
      });
      return false;
    }
    if (!/^[0-9]{10}$/.test(formData.number)) {
      toast.error("Enter a valid 10-digit phone number", {
        position: "top-center",
      });
      return false;
    }
    if (formData.password.length < 6) {
      toast.error("Password must be at least 6 characters", {
        position: "top-center",
      });
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match!", { position: "top-center" });
      return false;
    }
    return true;
  };

  // Handle Signup
  const handleSignup = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      const { data } = await axios.post(
        API_URL,
        {
          fullname: formData.name,
          email: formData.email,
          number: formData.number,
          password: formData.password,
        },
        { withCredentials: true }
      );

      if (data.success) {
        toast.success("Signup Successful 🎉", { position: "top-center" });
        setTimeout(() => navigate("/login"), 1500);
      } else {
        toast.error(data.message || "Signup failed", {
          position: "top-center",
        });
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong", {
        position: "top-center",
      });
    } finally {
      setLoading(false);
    }
  };

  // ------------------ JSX ------------------
  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black p-4 relative overflow-hidden">
        {/* Floating gradient blobs like login */}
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

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-md bg-black/40 backdrop-blur-xl shadow-xl rounded-2xl p-8 border border-gray-700 relative z-10"
        >
          {/* ---------- Heading ---------- */}
          <h2 className="text-3xl font-bold text-center text-gray-100 mb-2 drop-shadow">
            Create Account
          </h2>
          <p className="text-gray-400 text-center mb-6">
            Sign up with your Email
          </p>

          {/* ---------- Form ---------- */}
          <form onSubmit={handleSignup} className="space-y-4">
            <InputField
              icon={<FaUser />}
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
            />
            <InputField
              icon={<FaEnvelope />}
              type="email"
              name="email"
              placeholder="Email ID"
              value={formData.email}
              onChange={handleChange}
            />
            <InputField
              icon={<FaPhone />}
              type="tel"
              name="number"
              placeholder="Phone Number"
              value={formData.number}
              onChange={handleChange}
            />
            <InputField
              icon={<FaLock />}
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              toggleIcon={
                showPassword ? (
                  <FaEyeSlash
                    className="cursor-pointer"
                    onClick={() => setShowPassword(!showPassword)}
                  />
                ) : (
                  <FaEye
                    className="cursor-pointer"
                    onClick={() => setShowPassword(!showPassword)}
                  />
                )
              }
            />
            <InputField
              icon={<FaLock />}
              type={showConfirm ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              toggleIcon={
                showConfirm ? (
                  <FaEyeSlash
                    className="cursor-pointer"
                    onClick={() => setShowConfirm(!showConfirm)}
                  />
                ) : (
                  <FaEye
                    className="cursor-pointer"
                    onClick={() => setShowConfirm(!showConfirm)}
                  />
                )
              }
            />

            {/* Signup Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              disabled={loading}
              className={`w-full ${
                loading
                  ? "bg-gray-600"
                  : "bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
              } text-white font-semibold py-2 rounded-lg transition duration-300 shadow-lg`}
            >
              {loading ? "Signing up..." : "SIGN UP"}
            </motion.button>
          </form>

          {/* ---------- Footer ---------- */}
          <p className="text-sm text-center mt-6 text-gray-400">
            Already have an account?{" "}
            <span
              onClick={() => navigate("/login")}
              className="text-indigo-400 hover:underline cursor-pointer"
            >
              Login here
            </span>
          </p>
        </motion.div>
      </div>

      {/* Toast Container */}
      <ToastContainer />
    </>
  );
};

// ------------------ Reusable Components ------------------
const InputField = ({ icon, toggleIcon, ...props }) => (
  <div className="relative">
    <span className="absolute top-3 left-3 text-gray-500">{icon}</span>
    <input
      {...props}
      className="w-full bg-gray-900/60 text-gray-100 placeholder-gray-500 border border-gray-600 pl-10 pr-10 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
      required
    />
    {toggleIcon && (
      <span className="absolute top-3 right-3 text-gray-500">{toggleIcon}</span>
    )}
  </div>
);

export default Signup;