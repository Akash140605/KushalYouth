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
    <footer className="relative bg-gradient-to-r from-blue-800 via-blue-600 to-purple-700 text-white pt-4 overflow-hidden">
      {/* Glassmorphism Overlay */}
      <div className="absolute inset-0 bg-black/20 backdrop-blur-md"></div>

      {/* Main Footer Content */}
      <div className="relative z-10 px-6 md:px-12 py-4 grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Logo & Address */}
        <div>
          <h3 className="text-xl font-extrabold mb-2 tracking-wide">
            KUSALYOUTH
          </h3>
          <p className="text-gray-200 text-xs leading-5">
        
            <a
              href="mailto:official@kusalyouth.com"
              className="text-yellow-300 hover:text-white underline transition duration-300"
            >
              official@kusalyouth.com
            </a>
          </p>
        </div>

        {/* Navigation Links */}
        <div>
          <h4 className="text-base font-semibold mb-2 border-b border-yellow-400 inline-block pb-1">
            YOUTH
          </h4>
          <ul className="space-y-1 text-gray-300 text-xs flex flex-wrap gap-x-3 gap-y-1">
            {["Home", "Courses", "Quizzes", "About", "Blog", "Contact"].map(
              (item, index) => (
                <li key={index} className="w-1/2">
                  <a
                    href={`/${item.toLowerCase()}`}
                    className="hover:text-yellow-300 hover:translate-x-1 inline-block transition duration-300"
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
          <h4 className="text-base font-semibold mb-2 border-b border-yellow-400 inline-block pb-1">
            FOLLOW US
          </h4>
          <div className="flex flex-wrap gap-2">
            {[
              { icon: <FaTwitter />, color: "bg-blue-400" },
              { icon: <FaFacebookF />, color: "bg-blue-600" },
              { icon: <FaInstagram />, color: "bg-pink-500" },
              { icon: <FaPinterest />, color: "bg-red-600" },
              { icon: <FaYoutube />, color: "bg-red-500" },
              { icon: <FaGooglePlusG />, color: "bg-orange-500" },
            ].map((social, i) => (
              <div
                key={i}
                className={`w-8 h-8 flex items-center justify-center rounded-full ${social.color} text-white text-xs shadow-lg cursor-pointer transform hover:scale-110 hover:rotate-6 transition duration-300`}
              >
                {social.icon}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 border-t border-white/20 text-[10px] py-2 px-6 md:px-12 flex flex-col md:flex-row justify-between items-center">
        <div className="flex flex-wrap gap-3 mb-1 md:mb-0">
          {["Terms & Conditions", "Privacy Policy", "Sitemap"].map(
            (item, index) => (
              <a
                key={index}
                href="/terms"
                className="hover:text-yellow-300 hover:underline transition duration-300"
              >
                {item}
              </a>
            )
          )}
        </div>
        <p className="text-gray-300 text-center">
          © {new Date().getFullYear()}{" "}
          <span className="font-semibold text-white">Kusal Youth</span>. All
          rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
