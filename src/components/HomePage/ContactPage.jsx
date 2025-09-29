import React, { useState } from "react";
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import Navbar from "../Shared/Navbar";
import Footer from "../Shared/Footer";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      const res = await fetch(
        "https://kushal-backend-y-sand.vercel.app/api/v1/user/contact",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      if (res.ok) {
        setStatus("Message sent successfully ✅");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("Failed to send message ❌");
      }
    } catch (error) {
      console.error("Error:", error);
      setStatus("Something went wrong ❌");
    }
  };

  return (
    <>
      <Navbar />
      <div className="bg-gradient-to-br from-blue-100 via-purple-100 to-indigo-100 min-h-screen py-20 px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 drop-shadow-lg mb-4">
            Contact Us
          </h1>
          <p className="text-gray-700 max-w-3xl mx-auto text-lg md:text-xl">
            Have questions, suggestions, or want to collaborate? We’d love to
            hear from you! 💌
          </p>
        </div>

        {/* Contact Section */}
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="backdrop-blur-lg bg-white/70 shadow-2xl rounded-3xl p-10 border border-gray-200 hover:scale-105 transition transform duration-300">
            <h2 className="text-3xl font-bold text-gray-800 mb-8">
              Get in Touch
            </h2>
            <div className="space-y-6 text-gray-700">
              <div className="flex items-center space-x-4 hover:text-blue-600 transition">
                <FaPhone className="text-blue-600 text-2xl" />
                <span className="text-lg font-medium">+91 90680 51876</span>
              </div>
              <div className="flex items-center space-x-4 hover:text-purple-600 transition">
                <FaEnvelope className="text-purple-600 text-2xl" />
                <span className="text-lg font-medium">
                  official@kushalyouth.com
                </span>
              </div>
              <div className="flex items-center space-x-4 hover:text-indigo-600 transition">
                <FaMapMarkerAlt className="text-indigo-600 text-2xl" />
                <span className="text-lg font-medium">Bareilly, India</span>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="backdrop-blur-lg bg-white/70 shadow-2xl rounded-3xl p-10 border border-gray-200"
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-8">
              Send a Message
            </h2>
            <div className="space-y-6">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent shadow-sm"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent shadow-sm"
                required
              />
              <textarea
                rows="5"
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent shadow-sm"
                required
              ></textarea>
              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl transition transform hover:scale-105 hover:from-indigo-600 hover:via-purple-600 hover:to-blue-600 duration-300"
              >
                🚀 Send Message
              </button>
              {status && (
                <p className="text-center mt-4 text-gray-700 font-medium">
                  {status}
                </p>
              )}
            </div>
          </form>
        </div>

        {/* Google Map Section */}
        <div className="max-w-7xl mx-auto mt-16">
          <div className="backdrop-blur-lg bg-white/70 shadow-2xl rounded-3xl overflow-hidden border border-gray-200">
            <iframe
              title="Google Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14235.280354678112!2d79.3919262!3d28.3670357!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399fd958e9aa57fb%3A0xdbc6a0b8e8dd8fb3!2sBareilly%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1693470412345!5m2!1sen!2sin"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              className="rounded-3xl"
            ></iframe>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Contact;
