import React, { useState } from "react";
import Navbar from "../Shared/Navbar";
import Footer from "../Shared/Footer";
import { motion } from "framer-motion";

export default function RegistrationForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    fathersName: "",
    email: "",
    classRollNumber: "",
    course: "",
    department: "",
    year: "",
  });

  const whatsappLink = "https://chat.whatsapp.com/DTBPGie0bM133cu5bybd1B?mode=ems_qr_t";

  const courses = ["MCA", "MTech", "BTech", "P.G.D.C.A"];
  const departments = [
    "Computer Science & Information Technology",
    "Electrical Engineering",
    "Mechanical Engineering",
    "Electronics & Instrumentation Engineering",
    "Electronics & Communication Engineering",
    "Chemical Engineering",
  ];
  const years = ["First Year", "Second Year", "Third Year", "Fourth Year"];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.classRollNumber) {
      alert(
        "⚠️ Please fill the Class Roll Number field.\nUse Branch + Firstname (e.g., CSITAKASH)."
      );
      return;
    }

    try {
      const res = await fetch("https://kushalyouth.com/API/register.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (data.status === "success") {
        alert(
          "✅ Registration successful! All quiz details will be shared in the WhatsApp group."
        );
        setFormData({
          fullName: "",
          fathersName: "",
          email: "",
          classRollNumber: "",
          course: "",
          department: "",
          year: "",
        });
      } else {
        alert("⚠️ Error: " + data.message);
      }
    } catch (error) {
      alert("⚠️ Network Error: " + error.message);
    }
  };

  const handleJoinWhatsApp = () => {
    window.open(whatsappLink, "_blank");
  };

  const gadgets = [
    { icon: "💻", size: 50, x: "5%", y: "15%", rotate: [0, 15, -15, 0] },
    { icon: "📱", size: 45, x: "85%", y: "20%", rotate: [0, -20, 20, 0] },
    { icon: "🖥️", size: 55, x: "25%", y: "70%", rotate: [0, 10, -10, 0] },
    { icon: "💾", size: 50, x: "75%", y: "75%", rotate: [0, -15, 15, 0] },
    { icon: "⌨️", size: 50, x: "40%", y: "10%", rotate: [0, 10, -10, 0] },
    { icon: "🖱️", size: 35, x: "60%", y: "60%", rotate: [0, -10, 10, 0] },
    { icon: "🕹️", size: 45, x: "10%", y: "80%", rotate: [0, 20, -20, 0] },
    { icon: "📷", size: 50, x: "90%", y: "80%", rotate: [0, -15, 15, 0] },
  ];

  return (
    <>
      <Navbar />

      <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-[#0b0f19] via-[#0d1220] to-[#0b0f19] overflow-hidden px-4">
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

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-2xl bg-transparent backdrop-blur-lg shadow-2xl p-10 text-white relative z-10"
        >
          <h2 className="text-3xl font-bold text-center mb-4 bg-gradient-to-r from-red-500 via-orange-500 to-yellow-400 bg-clip-text text-transparent">
            Engineer's Day -2025 Quiz Registration
          </h2>

          <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-2xl shadow-xl mb-10 border border-yellow-500">
            <h3 className="text-3xl font-extrabold text-yellow-400 mb-6 text-center tracking-wide flex items-center justify-center gap-2">
              📋 Rules & Regulations
            </h3>

            <ol className="list-decimal list-inside space-y-4 text-lg leading-relaxed text-gray-100 font-sans max-w-3xl mx-auto">
              <li>This Quiz is Only For Engineering Students of MJPRU Campus Bareilly.</li>
               <li>
    <span className="font-semibold text-yellow-300">Brain Treasure:</span> 60 MCQs in 20 minutes.
  </li>
  <li>
    <span className="font-semibold text-yellow-300">Mind Marathon:</span> 20 MCQs in 5 minutes for top performers.
  </li>
  <li>
    <span className="font-semibold text-yellow-300">Rapid Fire:</span> Live questions will be asked instantly in the last round.
  </li>
              <li>No negative marking</li>
              <li>Must required Smartphone with internet facility.</li>
              <li>Prizes for winners.</li>
              <li>Use Branch + Firstname if no roll number (e.g., <code className="bg-gray-700 px-2 py-1 rounded">CSITAKASH</code>).</li>
              <li>Mandatory WhatsApp group joining for participation.</li>
            </ol>
          </div>

          <p className="text-center text-red-300 mb-4">
            Join our official WhatsApp Group for quiz updates.
          </p>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { label: "Full Name", name: "fullName", type: "text", required: true },
              { label: "Father's Name", name: "fathersName", type: "text", required: true },
              { label: "Email Address", name: "email", type: "email", required: true },
              { label: "Class Roll Number", name: "classRollNumber", type: "text", required: true, placeholder: "e.g., 25CS150" },
              { label: "Course", name: "course", type: "select", options: courses, required: true },
              { label: "Department", name: "department", type: "select", options: departments, required: true },
              { label: "Year", name: "year", type: "select", options: years, required: true },
            ].map((field, idx) =>
              field.type === "select" ? (
                <div key={idx}>
                  <label className="block mb-1 text-gray-300">{field.label}</label>
                  <select
                    name={field.name}
                    value={formData[field.name]}
                    onChange={handleChange}
                    required={field.required}
                    className="w-full px-4 py-2 bg-white/5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-inner"
                  >
                    <option value="">Select {field.label}</option>
                    {field.options.map((option, i) => (
                      <option key={i} value={option} className="text-black">{option}</option>
                    ))}
                  </select>
                </div>
              ) : (
                <div key={idx}>
                  <label className="block mb-1 text-gray-300">{field.label}</label>
                  <input
                    type={field.type}
                    name={field.name}
                    placeholder={field.placeholder || field.label}
                    value={formData[field.name]}
                    onChange={handleChange}
                    required={field.required}
                    className="w-full px-4 py-2 bg-white/5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-inner"
                  />
                </div>
              )
            )}

            <div className="col-span-1 md:col-span-2 flex flex-col md:flex-row gap-4 justify-center mt-6">
              <button type="submit" className="px-8 py-3 shadow-lg font-semibold transition-transform bg-gradient-to-r from-blue-500 to-purple-500 hover:scale-105">
                Register Now
              </button>

              <button type="button" onClick={handleJoinWhatsApp} className="px-8 py-3 bg-green-600 shadow-lg font-semibold hover:scale-105 transition-transform">
                Join WhatsApp
              </button>
            </div>
          </form>
        </motion.div>
      </div>

    </>
  );
}
