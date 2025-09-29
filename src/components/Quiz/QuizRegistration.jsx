// src/pages/QuizRegistration.jsx
import React, { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import Navbar from "../Shared/Navbar";
import Footer from "../Shared/Footer";
import axios from "axios";
import { motion } from "framer-motion";

// ✅ All Indian States
const states = [
  "Uttar Pradesh","Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Delhi","Goa","Gujarat",
  "Haryana","Himachal Pradesh","Jammu and Kashmir","Jharkhand","Karnataka","Kerala","Madhya Pradesh",
  "Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim",
  "Tamil Nadu","Telangana","Tripura","Uttarakhand","West Bengal","Other",
];

// ✅ Countries
const countries = [
  "India","Nepal","Bhutan","Bangladesh","Sri Lanka","Pakistan",
  "United States","United Kingdom","Canada","Australia","Other",
];

// ✅ WhatsApp group link
const whatsappLink = "https://chat.whatsapp.com/CvpWy3AwDxuJ9jJYBEgk4j?mode=ems_copy_t";

export default function QuizRegistration() {
  const location = useLocation();
  const navigate = useNavigate();
  const quizSchedule = location.state?.quizSchedule;

  const [formData, setFormData] = useState({
    name: "",
    fatherName: "",
    gender: "",
    dob: "",
    department: "",
    college: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    whatsapp: "",
    alternatePhone: "",
    email: "",
    country: "India",
    terms: false,
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // ✅ Animated gadgets
  const gadgets = [
    { icon: "💻", size: 70, x: "5%", y: "15%", rotate: [0, 15, -15, 0] },
    { icon: "📱", size: 65, x: "85%", y: "20%", rotate: [0, -20, 20, 0] },
    { icon: "🖥️", size: 75, x: "25%", y: "70%", rotate: [0, 10, -10, 0] },
    { icon: "💾", size: 70, x: "75%", y: "75%", rotate: [0, -15, 15, 0] },
    { icon: "⌨️", size: 65, x: "40%", y: "10%", rotate: [0, 10, -10, 0] },
    { icon: "🖱️", size: 55, x: "60%", y: "60%", rotate: [0, -10, 10, 0] },
    { icon: "🕹️", size: 65, x: "10%", y: "80%", rotate: [0, 20, -20, 0] },
    { icon: "📷", size: 70, x: "90%", y: "80%", rotate: [0, -15, 15, 0] },
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

  const validate = () => {
    const newErrors = {};
    Object.keys(formData).forEach((key) => {
      if (
        (key !== "terms" && !formData[key].trim()) ||
        (key === "terms" && !formData.terms)
      ) {
        newErrors[key] = true;
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegistration = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const registrationData = {
      ...formData,
      quizId: quizSchedule?.courseId || "ENG-DAY-QUIZ",
      registeredAt: new Date().toISOString(),
    };

    try {
      setLoading(true);
      console.log("📡 Sending Registration Request:", registrationData);

      const res = await axios.post(
        "https://kushal-backend-y.onrender.com/api/v1/quiz/registration/",
        registrationData,
        { withCredentials: true }
      );

      console.log("✅ Full Server Response:", res);
      console.log("✅ Response Data:", res.data);

      if (res.data?.success) {
        alert(`✅ Registration successful!\nMessage: ${res.data?.message}`);
        navigate("/");
      } else {
        alert(`❌ Registration failed!\nMessage: ${res.data?.message}`);
      }
    } catch (error) {
      console.error("❌ Registration Error Full:", error);
      console.error("❌ Error Response:", error.response?.data);

      const errMsg =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong";

      alert(`❌ ${errMsg}`);
    } finally {
      setLoading(false);
    }
  };

  if (!quizSchedule) {
    return (
      <>
        <Navbar />
        <div className="text-center mt-20 text-red-500 text-lg font-semibold">
          ⚠️ Invalid Access. Please register from the quiz list page.
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="relative min-h-screen flex items-center justify-center 
                      bg-gradient-to-b from-[#0b0f19] via-[#0d1220] to-[#0b0f19] 
                      overflow-hidden px-4 py-12">
        {/* Animated Gadgets */}
        {gadgets.map((g, i) => (
          <motion.div
            key={i}
            initial={{ y: 0, rotate: 0 }}
            animate={{ y: [0, -20, 0], rotate: g.rotate }}
            transition={{ duration: 6 + i, repeat: Infinity, ease: "easeInOut" }}
            className="absolute opacity-30"
            style={{ top: g.y, left: g.x, fontSize: g.size }}
          >
            {g.icon}
          </motion.div>
        ))}

        {/* Form Card */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-4xl bg-transparent backdrop-blur-lg shadow-2xl p-10 text-white relative z-10"
        >
          <h2 className="text-3xl font-bold text-center mb-2 p-5
                         bg-gradient-to-r from-red-500 via-orange-500 to-yellow-400 
                         bg-clip-text text-transparent">
            {quizSchedule.title} - Registration
          </h2>

          <p className="text-center text-red-300 mb-8">
            You can join our official{" "}
            <span className="text-green-400 font-semibold">WhatsApp group</span>{" "}
            to get quiz updates & details.
          </p>

          <form onSubmit={handleRegistration} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { name: "name", placeholder: "Full Name" },
              { name: "fatherName", placeholder: "Father’s Name" },
              { name: "gender", placeholder: "Gender", type: "select", options: ["Male", "Female", "Other"] },
              { name: "dob", placeholder: "Date of Birth", type: "date" },
              { name: "department", placeholder: "Department" },
              { name: "college", placeholder: "College / University" },
              { name: "address", placeholder: "Full Address" },
              { name: "city", placeholder: "City" },
              { name: "state", placeholder: "State", type: "select", options: states },
              { name: "pincode", placeholder: "Pincode / ZIP" },
              { name: "whatsapp", placeholder: "WhatsApp Number", type: "tel" },
              { name: "alternatePhone", placeholder: "Alternate Phone Number", type: "tel" },
              { name: "email", placeholder: "Email Address", type: "email" },
              { name: "country", placeholder: "Country", type: "select", options: countries },
            ].map((field, idx) => (
              <div key={idx} className="relative">
                <label className="text-sm text-gray-300 mb-1 block">{field.placeholder}</label>
                {field.type === "select" ? (
                  <select
                    name={field.name}
                    value={formData[field.name]}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 bg-white/5 text-white placeholder-gray-400 
                               focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-inner 
                               ${errors[field.name] ? "border border-red-500" : ""}`}
                    style={{ borderRadius: 0 }}
                  >
                    <option value="">Select {field.placeholder}</option>
                    {field.options.map((opt) => (
                      <option key={opt} value={opt} className="text-black">{opt}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    type={field.type || "text"}
                    name={field.name}
                    placeholder={field.placeholder}
                    value={formData[field.name]}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 bg-white/5 text-white placeholder-gray-400 
                               focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-inner 
                               ${errors[field.name] ? "border border-red-500" : ""}`}
                    style={{ borderRadius: 0 }}
                  />
                )}
                {errors[field.name] && (
                  <span className="text-red-500 text-sm absolute right-2 top-2">*</span>
                )}
              </div>
            ))}

            {/* Terms */}
            <div className="md:col-span-2 flex items-center space-x-2 mt-2">
              <input
                type="checkbox"
                name="terms"
                checked={formData.terms}
                onChange={handleChange}
                className="w-5 h-5 accent-orange-500"
              />
              <p className="text-gray-300 text-sm">
                I agree to the{" "}
                <Link to="/terms" className="text-orange-400 font-semibold hover:underline">
                  Terms & Conditions
                </Link>
                <span className="text-red-500">*</span>
              </p>
            </div>

            {/* Buttons */}
            <div className="col-span-1 md:col-span-2 flex flex-col md:flex-row gap-4 justify-center mt-6">
              <button
                type="submit"
                disabled={loading}
                className="px-8 py-3 shadow-lg font-semibold transition-transform 
                           bg-gradient-to-r from-blue-500 to-purple-500 hover:scale-105"
                style={{ borderRadius: 0 }}
              >
                {loading ? "Processing..." : "Register Now (Free)"}
              </button>

              <button
                type="button"
                onClick={() => window.open(whatsappLink, "_blank")}
                className="px-8 py-3 bg-green-600 shadow-lg font-semibold hover:scale-105 transition-transform"
                style={{ borderRadius: 0 }}
              >
                 Join WhatsApp
              </button>
            </div>
          </form>
        </motion.div>
      </div>

      <Footer />
    </>
  );
}
