import React from "react";
import { motion } from "framer-motion";
import Navbar from "../Shared/Navbar";
import Footer from "../Shared/Footer";
import {
  FaUsers,
  FaBullseye,
  FaGlobe,
  FaRocket,
  FaCrown,
  FaCode,
  FaCalendarCheck,
  FaUniversity,
  FaMedal,
  FaBolt,
} from "react-icons/fa";
import p1 from "../../assets/akas.jpg";
import p2 from "../../assets/yatend.jpeg";
import p3 from "../../assets/abhi.jpg";

const About = () => {
  const teamMembers = [
    {
      name: "Akash Gupta",
      role: "Founder & CEO",
      image: p1,
      desc: "B.Tech CSIT 4th Year · Product & Strategy · Partnerships with colleges",
      icon: <FaCrown className="text-yellow-400 text-xl mr-1" />,
      tag: "Vision & Partnerships",
    },
    {
      name: "Yatendra Singh",
      role: "Co-Founder & CTO",
      image: p2,
      desc: "B.Tech CSIT 4th Year · Full‑stack, infra & automation for events",
      icon: <FaCode className="text-sky-400 text-xl mr-1" />,
      tag: "Tech & Platforms",
    },
    {
      name: "Abhishek Kumar",
      role: "Content Manager",
      image: p3,
      desc: "B.Tech CSIT 4th Year · Question bank, quizzes & academic content",
      icon: null,
      tag: "Content & Academics",
    },
  ];

  const highlights = [
    {
      icon: <FaCalendarCheck className="text-emerald-400 text-xl" />,
      title: "On‑Ground & Online Quizzes",
      desc: "School & college quizzes, Olympiad‑style tests, AI/tech contests.",
    },
    {
      icon: <FaUniversity className="text-sky-400 text-xl" />,
      title: "College Collaborations",
      desc: "Tie‑ups with degree colleges for summits, workshops and fests.",
    },
    {
      icon: <FaMedal className="text-yellow-300 text-xl" />,
      title: "Recognition & Certificates",
      desc: "Digital scorecards, e‑certificates and leaderboard systems.",
    },
    {
      icon: <FaBolt className="text-purple-300 text-xl" />,
      title: "Tech‑Powered Experience",
      desc: "Custom quiz portal, dashboards and live result panels.",
    },
  ];

  const stats = [
    { label: "Students Engaged", value: "800+" },
    { label: "Quizzes & Events", value: "25+" },
    { label: "Partner Colleges", value: "5+" },
    { label: "Question Bank", value: "5k+" },
  ];

  return (
    <>
      <Navbar />
      <div className="w-full min-h-screen bg-slate-950 text-white font-inter relative overflow-hidden">
        {/* BG blobs / gradients */}
        <div className="pointer-events-none fixed inset-0 -z-10">
          <div className="absolute -top-40 -left-32 h-72 w-72 bg-emerald-500/25 blur-3xl rounded-full" />
          <div className="absolute top-32 -right-32 h-72 w-72 bg-sky-500/25 blur-3xl rounded-full" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-64 w-[28rem] bg-indigo-500/20 blur-3xl rounded-full" />
        </div>

        {/* HERO */}
        <section className="border-b border-slate-800">
          <div className="py-16 md:py-24 px-4 sm:px-6 lg:px-10 relative overflow-hidden">
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
              {/* Left: text */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
              >
                <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-emerald-400/80 mb-3">
                  About Kushal Youth
                </p>
                <h1 className="text-3xl md:text-5xl xl:text-6xl font-extrabold mb-4 md:mb-5 leading-tight bg-gradient-to-r from-emerald-400 via-sky-400 to-cyan-300 bg-clip-text text-transparent">
                  Where Students, Skills & Events Come Together
                </h1>
                <p className="text-slate-300 text-sm md:text-lg leading-relaxed max-w-xl">
                  Kushal Youth ek{" "}
                  <span className="text-emerald-300 font-semibold">
                    youth‑first learning & events platform
                  </span>{" "}
                  hai jo quizzes, summits, workshops aur skill‑based programs ke
                  through students ko real exposure deta hai.
                </p>
                <p className="mt-3 text-slate-400 text-xs md:text-sm">
                  From school quizzes to AI summits, hum colleges ke saath mil
                  kar technology‑driven competitions, question banks, automated
                  result systems aur certificates provide karte hain.
                </p>

                {/* quick badges */}
                <div className="mt-6 flex flex-wrap gap-3 text-xs sm:text-sm">
                  <span className="px-3 py-1 rounded-full bg-slate-900/80 border border-emerald-400/50 text-emerald-200">
                    Quiz & Olympiad Events
                  </span>
                  <span className="px-3 py-1 rounded-full bg-slate-900/80 border border-sky-400/50 text-sky-200">
                    College Collaborations
                  </span>
                  <span className="px-3 py-1 rounded-full bg-slate-900/80 border border-purple-400/50 text-purple-200">
                    Live Dashboards & Certificates
                  </span>
                </div>
              </motion.div>

              {/* Right: 3D card stack */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                className="relative flex justify-center"
              >
                <div className="relative w-full max-w-sm">
                  {/* back card */}
                  <div className="absolute -top-6 -right-4 w-full h-48 rounded-3xl bg-gradient-to-r from-sky-500/40 to-purple-500/40 blur-xl" />
                  {/* middle card */}
                  <motion.div
                    className="absolute -top-4 left-4 right-0 mx-auto h-52 rounded-3xl bg-slate-900/80 border border-slate-700/80"
                    initial={{ rotate: -6, y: 10 }}
                    animate={{ rotate: -3, y: 0 }}
                    transition={{ delay: 0.1 }}
                  />
                  {/* front card */}
                  <motion.div
                    whileHover={{ y: -6 }}
                    className="relative z-10 rounded-3xl bg-slate-900/90 border border-slate-700/80 p-5 shadow-[0_20px_60px_rgba(15,23,42,0.9)]"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-semibold text-emerald-300">
                        Upcoming Event
                      </span>
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-600">
                        Quiz · Summit · Workshop
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-50">
                      AI & Innovation Youth Summit
                    </h3>
                    <p className="mt-2 text-xs text-slate-300">
                      Custom question papers, live scoring, sponsor branding,
                      certificates – sab kuch ek hi tech platform se manage.
                    </p>
                    <div className="mt-4 grid grid-cols-3 gap-2 text-[11px] text-slate-300">
                      <div className="bg-slate-900/70 rounded-xl px-2 py-2 border border-slate-700">
                        <p className="text-[10px] text-slate-400">Students</p>
                        <p className="font-semibold text-emerald-300">800+</p>
                      </div>
                      <div className="bg-slate-900/70 rounded-xl px-2 py-2 border border-slate-700">
                        <p className="text-[10px] text-slate-400">Rounds</p>
                        <p className="font-semibold text-sky-300">MCQ · Rapid</p>
                      </div>
                      <div className="bg-slate-900/70 rounded-xl px-2 py-2 border border-slate-700">
                        <p className="text-[10px] text-slate-400">Mode</p>
                        <p className="font-semibold text-purple-300">
                          Online / On‑Campus
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </div>
                <FaRocket className="absolute hidden md:block text-slate-700/40 text-[180px] -right-10 -top-6 rotate-12 animate-pulse" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* IMPACT STRIP */}
        <section className="border-b border-slate-800 bg-slate-950/80">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-8 md:py-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 text-center">
              {stats.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.08 }}
                  className="bg-slate-900/70 border border-slate-800 rounded-2xl py-4 px-3"
                >
                  <p className="text-xl md:text-2xl font-bold text-emerald-300">
                    {item.value}
                  </p>
                  <p className="text-[11px] md:text-xs text-slate-400 mt-1">
                    {item.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* WHAT WE DO (Events & Platform) */}
        <section className="border-b border-slate-800">
          <div className="max-w-6xl mx-auto py-14 md:py-20 px-4 sm:px-6 lg:px-10">
            <h2 className="text-2xl md:text-3xl font-extrabold text-center mb-10 md:mb-12 bg-gradient-to-r from-emerald-400 to-sky-400 bg-clip-text text-transparent">
              What We Do
            </h2>

            <div className="grid md:grid-cols-2 gap-8 md:gap-10">
              <motion.div
                className="bg-slate-900/70 backdrop-blur-md border border-slate-800 rounded-2xl p-6 sm:p-8 hover:border-emerald-400/60 hover:shadow-[0_0_40px_rgba(16,185,129,0.25)] transition-all group"
                whileHover={{ y: -4 }}
              >
                <FaBullseye className="text-emerald-400 text-4xl mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl md:text-2xl font-bold text-emerald-300 mb-3">
                  Quiz, Competitions & Events
                </h3>
                <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                  - School & college quizzes (MCQ, rapid‑fire, buzzer style){" "}
                  <br />
                  - Subject‑wise Olympiad patterns (PCM, CS, GA, etc.) <br />
                  - AI, coding, entrepreneurship & innovation themed events <br />
                  - Sponsor branding, certificates, digital scorecards.
                </p>
              </motion.div>

              <motion.div
                className="bg-slate-900/70 backdrop-blur-md border border-slate-800 rounded-2xl p-6 sm:p-8 hover:border-sky-400/60 hover:shadow-[0_0_40px_rgba(56,189,248,0.25)] transition-all group"
                whileHover={{ y: -4 }}
              >
                <FaGlobe className="text-sky-400 text-4xl mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl md:text-2xl font-bold text-sky-300 mb-3">
                  Tech Platform & Automation
                </h3>
                <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                  - Custom quiz portal with login, leaderboards & analytics <br />
                  - Auto‑evaluation, instant ranking & PDF score reports <br />
                  - Event registrations, attendance & communication system <br />
                  - College‑branded dashboards for principals & coordinators.
                </p>
              </motion.div>
            </div>

            {/* small highlight cards */}
            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {highlights.map((h, i) => (
                <motion.div
                  key={h.title}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i }}
                  className="bg-slate-900/70 border border-slate-800 rounded-2xl p-4 flex flex-col gap-2"
                >
                  <div className="flex items-center gap-2">
                    {h.icon}
                    <p className="text-sm font-semibold text-slate-50">
                      {h.title}
                    </p>
                  </div>
                  <p className="text-xs text-slate-300">{h.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* TEAM */}
        <section className="border-b border-slate-800">
          <div className="max-w-6xl mx-auto py-14 md:py-20 px-4 sm:px-6 lg:px-10">
            <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-10 md:mb-14 bg-gradient-to-r from-emerald-400 to-sky-400 bg-clip-text text-transparent">
              Meet Our Core Team
            </h2>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-10">
              {teamMembers.map((member, index) => (
                <motion.div
                  key={index}
                  className="relative bg-slate-900/70 backdrop-blur-md border border-slate-800 rounded-2xl p-6 sm:p-7 flex flex-col items-center text-center hover:border-emerald-400/60 hover:shadow-[0_0_40px_rgba(16,185,129,0.25)] transition-all group"
                  whileHover={{ y: -6 }}
                >
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-2 border-emerald-400/60 shadow-lg shadow-emerald-500/30 overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <h3 className="mt-4 sm:mt-5 text-lg md:text-xl font-bold text-slate-50 flex items-center justify-center gap-1">
                    {member.icon}
                    <span>{member.name}</span>
                  </h3>

                  <p className="text-emerald-300 font-semibold text-xs md:text-sm mb-1 tracking-wide uppercase">
                    {member.role}
                  </p>

                  <p className="text-[11px] md:text-xs text-slate-400 mb-2">
                    {member.tag}
                  </p>

                  <p className="text-slate-300 text-xs md:text-sm">
                    {member.desc}
                  </p>

                  <div className="absolute -top-3 right-4 px-2 py-1 rounded-full bg-slate-900/90 border border-emerald-400/60 text-[10px] text-emerald-200 flex items-center gap-1">
                    <FaBolt className="text-emerald-300" />
                    Core Team
                  </div>

                  <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-r from-emerald-500/5 via-sky-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA: Colleges + Students */}
        <section className="py-14 md:py-20 px-4 sm:px-6 lg:px-10 text-center relative">
          <motion.h2
            className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 leading-snug bg-gradient-to-r from-emerald-400 via-sky-400 to-cyan-300 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Ready to Host or Participate?
          </motion.h2>
          <motion.p
            className="text-slate-300 mb-8 md:mb-10 text-sm md:text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
          >
            Degree college ho ya school –{" "}
            <span className="text-emerald-300 font-semibold">Kushal Youth</span>{" "}
            ke saath aap apne campus me professional quizzes, events aur
            tech‑driven competitions easily host kar sakte hain. Students directly
            portal se register bhi kar sakte hain.
          </motion.p>

          <div className="flex flex-wrap justify-center gap-4">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              href="/contact"
              className="inline-flex items-center justify-center px-7 md:px-9 py-3 md:py-3.5 bg-gradient-to-r from-emerald-500 via-sky-500 to-cyan-400 text-white font-medium text-sm md:text-base rounded-full shadow-lg shadow-emerald-500/30"
            >
              For Colleges · Host an Event
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              href="/register"
              className="inline-flex items-center justify-center px-7 md:px-9 py-3 md:py-3.5 border border-slate-600 text-slate-100 font-medium text-sm md:text-base rounded-full bg-slate-900/70 hover:border-emerald-400/70 transition"
            >
              For Students · Join Kushal Youth
            </motion.a>
          </div>

          <FaUsers className="absolute hidden md:block text-slate-700/40 text-[200px] md:text-[220px] -left-6 md:-left-10 bottom-0 animate-pulse" />
        </section>
      </div>
      <Footer />
    </>
  );
};

export default About;
