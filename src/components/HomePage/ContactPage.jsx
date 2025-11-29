import React, { useState } from "react";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaUniversity, FaUserGraduate } from "react-icons/fa";
import Navbar from "../Shared/Navbar";
import Footer from "../Shared/Footer";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      const res = await fetch(
        "https://kushal-backend-y-sand.vercel.app/api/v1/user/contact",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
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
      <div className="bg-slate-950 min-h-screen text-white py-16 px-4 sm:px-6 lg:px-10 relative overflow-hidden">
        {/* BG blobs */}
        <div className="pointer-events-none fixed inset-0 -z-10">
          <div className="absolute -top-40 -left-32 h-72 w-72 bg-emerald-500/25 blur-3xl rounded-full" />
          <div className="absolute top-32 -right-32 h-72 w-72 bg-sky-500/25 blur-3xl rounded-full" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-64 w-[28rem] bg-indigo-500/20 blur-3xl rounded-full" />
        </div>

        {/* Header */}
        <div className="max-w-5xl mx-auto text-center mb-14">
          <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-emerald-400/80 mb-3">
            Contact Kushal Youth
          </p>
          <h1 className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-sky-400 to-cyan-300 mb-4">
            Let’s Plan Your Next Quiz or Event
          </h1>
          <p className="text-slate-300 text-sm md:text-lg max-w-2xl mx-auto">
            Colleges, schools aur students – sab ke liye open hai. Collaboration,
            event hosting, sponsorships ya general queries ke liye form fill karein.
          </p>
        </div>

        {/* Main grid */}
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-start">
          {/* Contact Info + segments */}
          <div className="space-y-6">
            {/* Card 1: Contact info */}
            <div className="backdrop-blur-md bg-slate-900/80 shadow-[0_20px_60px_rgba(15,23,42,0.9)] rounded-3xl p-8 border border-slate-800">
              <h2 className="text-2xl md:text-3xl font-bold mb-6 bg-gradient-to-r from-emerald-400 to-sky-400 bg-clip-text text-transparent">
                Get in Touch
              </h2>
              <div className="space-y-5 text-sm md:text-base">
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 flex items-center justify-center rounded-2xl bg-slate-900 border border-emerald-400/60">
                    <FaPhone className="text-emerald-300 text-xl" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-xs uppercase tracking-wide">
                      Call / WhatsApp
                    </p>
                    <p className="text-slate-50 font-semibold text-sm md:text-base">
                      +91 90680 51876
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 flex items-center justify-center rounded-2xl bg-slate-900 border border-sky-400/60">
                    <FaEnvelope className="text-sky-300 text-xl" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-xs uppercase tracking-wide">
                      Email
                    </p>
                    <a
                      href="mailto:official@kushalyouth.com"
                      className="text-slate-50 font-semibold text-sm md:text-base hover:text-sky-300"
                    >
                      official@kushalyouth.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 flex items-center justify-center rounded-2xl bg-slate-900 border border-purple-400/60">
                    <FaMapMarkerAlt className="text-purple-300 text-xl" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-xs uppercase tracking-wide">
                      Location
                    </p>
                    <p className="text-slate-50 font-semibold text-sm md:text-base">
                      Bareilly, Uttar Pradesh, India
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2: For Colleges / For Students */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="backdrop-blur-md bg-slate-900/80 rounded-2xl p-5 border border-slate-800 hover:border-emerald-400/60 transition-all">
                <div className="flex items-center gap-3 mb-2">
                  <FaUniversity className="text-emerald-300 text-xl" />
                  <p className="font-semibold text-sm md:text-base">
                    For Colleges & Schools
                  </p>
                </div>
                <p className="text-xs md:text-sm text-slate-300">
                  • Quiz / Olympiad event host karna hai?  
                  • Sponsorship deck & branding chahiye?  
                  • Fully managed tech + content solution.
                </p>
              </div>
              <div className="backdrop-blur-md bg-slate-900/80 rounded-2xl p-5 border border-slate-800 hover:border-sky-400/60 transition-all">
                <div className="flex items-center gap-3 mb-2">
                  <FaUserGraduate className="text-sky-300 text-xl" />
                  <p className="font-semibold text-sm md:text-base">
                    For Students
                  </p>
                </div>
                <p className="text-xs md:text-sm text-slate-300">
                  • Upcoming quizzes & events info  
                  • Volunteer / campus ambassador  
                  • Doubts about certificates or results.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="backdrop-blur-md bg-slate-900/80 shadow-[0_20px_60px_rgba(15,23,42,0.9)] rounded-3xl p-8 border border-slate-800"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-6 bg-gradient-to-r from-emerald-400 to-sky-400 bg-clip-text text-transparent">
              Send us a message
            </h2>
            <p className="text-slate-400 text-xs md:text-sm mb-5">
              Short me clear likho: College / Student, kis type ka event / query
              hai, expected dates, city, approx students count, etc.
            </p>
            <div className="space-y-5">
              <input
                type="text"
                name="name"
                placeholder="Your Name / College Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-slate-950/60 border border-slate-700 rounded-xl px-4 py-3 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-slate-50 placeholder:text-slate-500"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-slate-950/60 border border-slate-700 rounded-xl px-4 py-3 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-slate-50 placeholder:text-slate-500"
                required
              />
              <textarea
                rows="5"
                name="message"
                placeholder="Write your message (event details / collaboration / question)…"
                value={formData.message}
                onChange={handleChange}
                className="w-full bg-slate-950/60 border border-slate-700 rounded-xl px-4 py-3 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-slate-50 placeholder:text-slate-500"
                required
              />

              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-emerald-500 via-sky-500 to-cyan-400 text-white font-semibold rounded-2xl shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/40 transition-transform duration-300 hover:scale-[1.02]"
              >
                🚀 Send Message
              </button>

              {status && (
                <p className="text-center mt-3 text-sm font-medium text-slate-200">
                  {status}
                </p>
              )}
            </div>
          </form>
        </div>

        {/* Map */}
        <div className="max-w-7xl mx-auto mt-14">
          <div className="backdrop-blur-md bg-slate-900/80 shadow-[0_20px_60px_rgba(15,23,42,0.9)] rounded-3xl overflow-hidden border border-slate-800">
            <iframe
              title="Google Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14235.280354678112!2d79.3919262!3d28.3670357!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399fd958e9aa57fb%3A0xdbc6a0b8e8dd8fb3!2sBareilly%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1693470412345!5m2!1sen!2sin"
              width="100%"
              height="380"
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
