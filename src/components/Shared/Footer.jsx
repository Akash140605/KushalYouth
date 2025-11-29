// src/components/Shared/Footer.jsx
import React from "react";
import {
  FaTwitter,
  FaFacebookF,
  FaYoutube,
  FaPinterest,
  FaGooglePlusG,
  FaInstagram,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="relative bg-slate-950 text-white pt-4 overflow-hidden border-t border-slate-800">
      {/* Soft gradient blobs */}
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 via-sky-500/10 to-indigo-500/10" />
      <div className="absolute -top-10 -left-10 h-32 w-32 bg-emerald-400/15 blur-3xl rounded-full" />
      <div className="absolute -bottom-10 right-0 h-40 w-40 bg-sky-400/15 blur-3xl rounded-full" />

      {/* Main Footer Content */}
      <div className="relative z-10 w-full px-3 sm:px-4 lg:px-8 py-6 grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {/* Logo & Contact */}
        <div>
          <h3 className="text-xl font-extrabold mb-2 tracking-wide text-emerald-300">
            KUSHALYOUTH
          </h3>
          <p className="text-slate-200 text-xs leading-5">
            Building skills and confidence through vocational courses and
            engaging quiz competitions for youth.
          </p>
          <p className="mt-3 text-slate-100 text-xs">
            Email:{" "}
            <a
              href="mailto:official@kusalyouth.com"
              className="text-emerald-300 hover:text-emerald-200 underline transition duration-300"
            >
              official@kusalyouth.com
            </a>
          </p>
        </div>

        {/* Navigation Links */}
        <div>
          <h4 className="text-base font-semibold mb-2 border-b border-emerald-400 inline-block pb-1">
            YOUTH
          </h4>
          <ul className="space-y-1 text-slate-200 text-xs flex flex-wrap gap-x-3 gap-y-1">
            {["Home", "Courses", "Quizzes", "About", "Blog", "Contact"].map(
              (item, index) => (
                <li key={index} className="w-1/2">
                  <a
                    href={`/${item.toLowerCase()}`}
                    className="hover:text-emerald-300 hover:translate-x-1 inline-block transition duration-300"
                  >
                    {item}
                  </a>
                </li>
              )
            )}
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h4 className="text-base font-semibold mb-2 border-b border-emerald-400 inline-block pb-1">
            FOLLOW US
          </h4>
          <div className="flex flex-wrap gap-2">
            {[
              { icon: <FaTwitter />, color: "bg-sky-500" },
              { icon: <FaFacebookF />, color: "bg-blue-600" },
              { icon: <FaInstagram />, color: "bg-pink-500" },
              { icon: <FaPinterest />, color: "bg-red-600" },
              { icon: <FaYoutube />, color: "bg-red-500" },
              { icon: <FaGooglePlusG />, color: "bg-orange-500" },
            ].map((social, i) => (
              <div
                key={i}
                className={`w-8 h-8 flex items-center justify-center rounded-full ${social.color} text-white text-xs shadow-lg cursor-pointer transform hover:scale-110 hover:rotate-3 transition duration-300`}
              >
                {social.icon}
              </div>
            ))}
          </div>
        </div>

        {/* Quick Info */}
        <div>
          <h4 className="text-base font-semibold mb-2 border-b border-emerald-400 inline-block pb-1">
            QUICK INFO
          </h4>
          <ul className="space-y-1 text-slate-200 text-xs">
            <li>Regular quizzes & events</li>
            <li>Certificates for top performers</li>
            <li>Skill‑based vocational programs</li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 border-t border-slate-800 text-[10px] py-2 w-full px-3 sm:px-4 lg:px-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          <div className="flex flex-wrap gap-3">
            {["Terms & Conditions", "Privacy Policy", "Sitemap"].map(
              (item, index) => (
                <a
                  key={index}
                  href="/terms"
                  className="hover:text-emerald-300 hover:underline transition duration-300 text-slate-300"
                >
                  {item}
                </a>
              )
            )}
          </div>
          <p className="text-slate-300 text-center">
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold text-slate-50">Kushal Youth</span>.
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
