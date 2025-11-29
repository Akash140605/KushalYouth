// src/components/QuizRegistration/QuizRegistrationForm.jsx
import React, { useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

const stateList = [
  "Uttar Pradesh",
  "Delhi",
  "Rajasthan",
  "Bihar",
  "Madhya Pradesh",
  "Maharashtra",
  "Gujarat",
  "Punjab",
  "Haryana",
  "Uttarakhand",
  "Jharkhand",
  "Chhattisgarh",
  "West Bengal",
  "Odisha",
  "Karnataka",
  "Tamil Nadu",
  "Kerala",
  "Andhra Pradesh",
  "Telangana",
];

const QuizRegistrationForm = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    fatherName: "",
    category: "",
    dob: "",
    gender: "",
    address: "",
    city: "",
    state: "Uttar Pradesh",
    pincode: "",
    password: "",
    email: "",
    phone: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const [msgType, setMsgType] = useState("info"); // success | error | warning
  const [successModalOpen, setSuccessModalOpen] = useState(false);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submitRegistration = async () => {
    if (
      !form.name ||
      !form.fatherName ||
      !form.category ||
      !form.dob ||
      !form.gender ||
      !form.address ||
      !form.city ||
      !form.state ||
      !form.pincode ||
      !form.password ||
      !form.email ||
      !form.phone
    ) {
      setMsgType("warning");
      setMsg("⚠️ Please fill all fields!");
      return;
    }

    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(form.phone)) {
      setMsgType("warning");
      setMsg("⚠️ Phone number must be 10 digits!");
      return;
    }

    setLoading(true);
    setMsgType("info");
    setMsg("Submitting...");

    try {
      const res = await axios.post(
        "https://kushalyouth.com/API/register_quiz.php",
        form
      );

      if (res.data.success) {
        setMsgType("success");
        setMsg("✅ Registered Successfully!");

        // Success popup open
        setSuccessModalOpen(true);

        // 2.5 sec baad home redirect
        setTimeout(() => {
          setSuccessModalOpen(false);
          navigate("/");
        }, 2500);
      } else {
        setMsgType("error");
        setMsg("❌ " + res.data.message);
      }
    } catch (err) {
      setMsgType("error");
      setMsg("❌ Network error!");
    }

    setLoading(false);
  };

  const inputClass =
    "w-full rounded-xl border border-slate-700/70 bg-slate-900/60 px-3 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-400/60 focus:border-emerald-400 transition";
  const labelClass = "text-xs font-medium text-slate-200 mb-1";

  return (
    <div
      className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-4 py-10 relative overflow-hidden"
    >
      {/* Full background image with dark overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/4144096/pexels-photo-4144096.jpeg?auto=compress&cs=tinysrgb&w=1600')",
        }}
      />
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" />

      {/* Main Card */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 160, damping: 18 }}
        className="relative bg-slate-900/85 border border-slate-700/70 shadow-[0_0_40px_rgba(15,23,42,0.9)] rounded-2xl w-full max-w-3xl p-6 sm:p-8 backdrop-blur-xl"
      >
        {/* Header */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-emerald-400">
              Quiz Registration
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Fill your details carefully to participate in the quiz.
            </p>
          </div>
          <div className="text-right text-[11px] text-slate-300">
            <p>📌 Ambedkar Punyatithi Special Quiz</p>
            <p>⏱️ Online • Limited seats</p>
          </div>
        </div>

        {/* Form grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Full Name */}
          <div className="flex flex-col">
            <label className={labelClass}>Full Name</label>
            <input
              name="name"
              value={form.name}
              onChange={update}
              placeholder="Enter your full name"
              className={inputClass}
            />
          </div>

          {/* Father Name */}
          <div className="flex flex-col">
            <label className={labelClass}>Father's Name</label>
            <input
              name="fatherName"
              value={form.fatherName}
              onChange={update}
              placeholder="Enter father's name"
              className={inputClass}
            />
          </div>

          {/* Category */}
          <div className="flex flex-col">
            <label className={labelClass}>Category</label>
            <select
              name="category"
              value={form.category}
              onChange={update}
              className={inputClass}
            >
              <option value="">Select Category</option>
              <option value="GEN">General</option>
              <option value="OBC">OBC</option>
              <option value="SC">SC</option>
              <option value="ST">ST</option>
            </select>
          </div>

          {/* DOB */}
          <div className="flex flex-col">
            <label className={labelClass}>Date of Birth</label>
            <input
              type="date"
              name="dob"
              value={form.dob}
              onChange={update}
              className={inputClass}
            />
          </div>

          {/* Gender */}
          <div className="flex flex-col">
            <label className={labelClass}>Gender</label>
            <select
              name="gender"
              value={form.gender}
              onChange={update}
              className={inputClass}
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Password + eye toggle */}
          <div className="flex flex-col">
            <label className={labelClass}>Create Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={update}
                placeholder="Create a password"
                className={`${inputClass} pr-10`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute inset-y-0 right-0 px-3 flex items-center text-slate-400 hover:text-emerald-400 text-lg"
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>
            <p className="mt-1 text-[10px] text-slate-400">
              Note: Password is shown only on your screen.
            </p>
          </div>

          {/* Email */}
          <div className="flex flex-col">
            <label className={labelClass}>Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={update}
              placeholder="you@example.com"
              className={inputClass}
            />
          </div>

          {/* Phone */}
          <div className="flex flex-col">
            <label className={labelClass}>Phone Number</label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={update}
              placeholder="10 digit mobile number"
              className={inputClass}
            />
          </div>

          {/* Address */}
          <div className="flex flex-col md:col-span-2">
            <label className={labelClass}>Full Address</label>
            <input
              name="address"
              value={form.address}
              onChange={update}
              placeholder="House No, Street, Area"
              className={inputClass}
            />
          </div>

          {/* City */}
          <div className="flex flex-col">
            <label className={labelClass}>City</label>
            <input
              name="city"
              value={form.city}
              onChange={update}
              placeholder="City"
              className={inputClass}
            />
          </div>

          {/* Pincode */}
          <div className="flex flex-col">
            <label className={labelClass}>Pincode</label>
            <input
              name="pincode"
              value={form.pincode}
              onChange={update}
              placeholder="Pincode"
              className={inputClass}
            />
          </div>

          {/* State */}
          <div className="flex flex-col md:col-span-2">
            <label className={labelClass}>State</label>
            <select
              name="state"
              value={form.state}
              onChange={update}
              className={inputClass}
            >
              {stateList.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Submit button + message */}
        <button
          onClick={submitRegistration}
          disabled={loading}
          className="mt-6 w-full py-3.5 bg-gradient-to-r from-emerald-400 via-teal-400 to-indigo-500 font-semibold text-slate-950 rounded-xl shadow-[0_15px_40px_rgba(16,185,129,0.35)] hover:shadow-[0_20px_45px_rgba(79,70,229,0.45)] hover:from-emerald-300 hover:to-indigo-400 transition disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? "⏳ Submitting..." : "Submit Registration"}
        </button>

        {msg && (
          <p
            className={`mt-4 text-center text-sm font-medium ${
              msgType === "success"
                ? "text-emerald-300"
                : msgType === "error"
                ? "text-red-300"
                : "text-amber-300"
            }`}
          >
            {msg}
          </p>
        )}
      </motion.div>

      {/* Success Popup Modal */}
      <AnimatePresence>
        {successModalOpen && (
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              transition={{ type: "spring", stiffness: 180, damping: 16 }}
              className="bg-slate-900/95 border border-emerald-400/40 rounded-2xl px-6 py-5 max-w-sm w-[90%] text-center shadow-[0_0_40px_rgba(16,185,129,0.6)]"
            >
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 border border-emerald-400/60">
                <span className="text-2xl">✅</span>
              </div>
              <h2 className="text-lg font-bold text-emerald-300 mb-1">
                Registration Successful!
              </h2>
              <p className="text-xs text-slate-200 mb-3">
                You are successfully registered for the quiz. Redirecting to
                home...
              </p>
              <p className="text-[10px] text-slate-400">
                Please do not refresh. You will be taken to the homepage
                automatically.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default QuizRegistrationForm;
