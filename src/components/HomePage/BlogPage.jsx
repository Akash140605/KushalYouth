import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../Shared/Navbar";
import Footer from "../Shared/Footer";

const blogPosts = [
  {
    id: 1,
    title: "Time Management for Indian College Students",
    desc:
      "Notes, assignments, coaching, part-time work – sab manage karna easy nahi hota. Is article me hum simple system batate hain: weekly timetable, realistic targets, Pomodoro (25–5) blocks, aur Sunday ko light revision + planning. Aim ye hai ki raat bhar jagne wali aadat kam ho aur daily 3–4 focused ghante nikal pao.",
    author: "Yatendra Singh",
    date: "August 15, 2025",
    tag: "Productivity",
  },
  {
    id: 2,
    title: "Kaun Sa Programming Language Pehle Seekhen? (2025 Guide)",
    desc:
      "India me majority freshers ko confusion hota hai: C, C++, Java, Python ya direct web (JS/TS)? Hum yahan ek simple roadmap share kar rahe hain – basics ke liye C/C++, placement DSA ke liye Java/Python, aur development ke liye JavaScript + React. Saath hi, bina basics strong kiye sirf frameworks pe jump karne ke risks bhi clear karenge.",
    author: "Akash Gupta",
    date: "August 12, 2025",
    tag: "Tech & Coding",
  },
  {
    id: 3,
    title: "Active Recall & Spaced Repetition: Notes Ratte Bina Yaad Kaise Rakhen?",
    desc:
      "Sirf highlighter se book color karke ya notes baar‑baar padhne se yaad nahi hota. Research ke hisaab se active recall (khud se question–answer karna) aur spaced repetition (baar‑baar chhote intervals pe revise) sabse effective technique hai. Is blog me flashcards, previous year papers aur ‘blurting method’ ka practical use dikhaya gaya hai.",
    author: "Kushal Youth Team",
    date: "August 8, 2025",
    tag: "Exam Prep",
  },
  {
    id: 4,
    title: "Phone Se Distraction Kaise Kam Kare Jab Online Padhna Zaroori Ho?",
    desc:
      "JEE/placement ke videos bhi phone pe, aur distraction (YouTube shorts, Insta Reels) bhi wahi. Is article me hum kuch India‑friendly hacks share karte hain: separate “study only” browser/profile, app timers, lock‑in study sessions with friends, aur ‘reward scroll’ system – pehle 50 min study, fir 10 min casual phone.",
    author: "Ankit Sharma",
    date: "August 5, 2025",
    tag: "Focus",
  },
  {
    id: 5,
    title: "Free Resources Jo Har Competitive Exam Aspirant Ko Pata Hone Chahiye",
    desc:
      "SSC, Banking, State exams ya CUET – har jagah same pattern: PYQs, mock tests, basic NCERTs. Yahaan hum kuch genuine free resources list kar rahe hain jahan se students daily practice kar sakte hain: previous year papers, mock test portals, RBI/PIB/official websites aur kuch trusted YouTube channels. Focus quality pe hai, quantity pe nahi.",
    author: "Priya Verma",
    date: "August 2, 2025",
    tag: "Resources",
  },
  {
    id: 6,
    title: "Daily Reading Habit: 20–30 Minute Jo Life Bhar Kaam Aayega",
    desc:
      "English improve karni ho, interviews clear karne ho ya GK strong rakhna ho – roz 20–30 minute padhne ki habit sabse underrated skill hai. Is blog me simple routine diya hai: ek English article, ek Hindi/vernacular news summary, aur week me ek baar long‑form blog/report. Plus, affordable ya free sources ka list bhi hai.",
    author: "Rahul Mehta",
    date: "July 30, 2025",
    tag: "Habits",
  },
];

const Blog = () => {
  const [selectedPost, setSelectedPost] = useState(null);

  const handleOpen = (post) => setSelectedPost(post);
  const handleClose = () => setSelectedPost(null);

  return (
    <>
      <Navbar />
      <div className="bg-slate-950 min-h-screen text-white font-inter relative overflow-hidden">
        {/* BG blobs */}
        <div className="pointer-events-none fixed inset-0 -z-10">
          <div className="absolute -top-40 -left-32 h-72 w-72 bg-emerald-500/25 blur-3xl rounded-full" />
          <div className="absolute top-32 -right-32 h-72 w-72 bg-sky-500/25 blur-3xl rounded-full" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-64 w-[28rem] bg-indigo-500/20 blur-3xl rounded-full" />
        </div>

        {/* Header */}
        <motion.div
          className="max-w-5xl mx-auto text-center pt-16 pb-10 px-4 sm:px-6"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-emerald-400/80 mb-2">
            Kushal Youth · Insights
          </p>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold mb-4">
            <span className="bg-gradient-to-r from-emerald-400 via-sky-400 to-cyan-300 bg-clip-text text-transparent drop-shadow-lg">
              Student Blog
            </span>
          </h1>
          <p className="text-slate-300 max-w-2xl sm:max-w-3xl mx-auto text-sm sm:text-lg md:text-xl leading-relaxed">
            Real stories, genuine advice – Indian students ke liye banaya gaya
            blog jisme study, tech, exams aur habits sab cover hota hai.
          </p>
        </motion.div>

        {/* Blog Cards */}
        <div className="max-w-7xl mx-auto pb-16 px-4 sm:px-6 md:px-10 grid gap-7 sm:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              className="relative group cursor-pointer"
              whileHover={{ y: -8, scale: 1.01 }}
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              onClick={() => handleOpen(post)}
            >
              {/* glow border */}
              <div className="absolute -inset-[1px] bg-gradient-to-br from-emerald-500 via-sky-500 to-cyan-400 opacity-0 group-hover:opacity-80 blur-lg transition duration-500 rounded-2xl" />

              <div className="relative bg-slate-900/85 border border-slate-800 rounded-2xl overflow-hidden shadow-[0_18px_40px_rgba(15,23,42,0.9)] flex flex-col h-full">
                <div className="h-1.5 bg-gradient-to-r from-emerald-400 via-sky-400 to-cyan-300" />

                <div className="px-4 pt-4 flex items-center justify-between text-[11px] text-slate-400">
                  <span className="px-2 py-0.5 rounded-full bg-slate-950/80 border border-emerald-400/40 text-emerald-200 font-semibold">
                    {post.tag}
                  </span>
                  <span>{post.date}</span>
                </div>

                <div className="px-4 pb-4 pt-2 sm:px-5 sm:pb-5 sm:pt-3 flex flex-col flex-1">
                  <h2 className="text-lg sm:text-xl font-bold text-slate-50 mb-2 group-hover:text-emerald-300 transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-slate-300 text-xs sm:text-sm mb-4 line-clamp-3">
                    {post.desc}
                  </p>

                  <div className="mt-auto flex items-center justify-between text-[11px] sm:text-xs text-slate-400">
                    <span>✍️ {post.author}</span>
                    <button className="relative text-emerald-300 font-semibold flex items-center gap-1 group/read">
                      <span>Open</span>
                      <span className="inline-block translate-x-0 group-hover/read:translate-x-1 transition-transform">
                        →
                      </span>
                    </button>
                  </div>
                </div>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300" />
              </div>
            </motion.article>
          ))}
        </div>

        {/* Modal */}
        <AnimatePresence>
          {selectedPost && (
            <motion.div
              className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleClose}
            >
              <motion.div
                className="relative max-w-2xl w-full bg-slate-950/95 border border-slate-800 rounded-2xl p-5 sm:p-7 shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
                initial={{ scale: 0.9, y: 20, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.9, y: 20, opacity: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="h-1.5 rounded-full bg-gradient-to-r from-emerald-400 via-sky-400 to-cyan-300 mb-4" />

                <div className="flex items-center justify-between text-[11px] sm:text-xs text-slate-400 mb-2">
                  <span className="px-2 py-0.5 rounded-full bg-slate-900 border border-emerald-400/40 text-emerald-200 font-semibold">
                    {selectedPost.tag}
                  </span>
                  <span>{selectedPost.date}</span>
                </div>

                <h2 className="text-xl sm:text-2xl font-bold text-slate-50 mb-2">
                  {selectedPost.title}
                </h2>
                <p className="text-[12px] sm:text-sm text-slate-400 mb-4">
                  ✍️ {selectedPost.author}
                </p>

                <p className="text-sm sm:text-base text-slate-200 leading-relaxed whitespace-pre-line">
                  {selectedPost.desc}
                </p>

                <div className="mt-5 flex justify-end">
                  <button
                    onClick={handleClose}
                    className="px-4 py-1.5 rounded-full text-xs sm:text-sm bg-slate-900 border border-slate-600 text-slate-200 hover:border-emerald-400/70 hover:text-emerald-200 transition"
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <Footer />
    </>
  );
};

export default Blog;
