import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";
import { LuSearch } from "react-icons/lu";
import Navbar from "../Shared/Navbar";
import Footer from "../Shared/Footer";
import { useNavigate } from "react-router-dom";

const randomCourses = [
  {
    id: 1,
    title: "MERN Full Stack Development",
    instructor: "John Doe",
    desc: "Learn to build powerful web apps with MongoDB, Express, React, and Node.js.",
    duration: "8 Weeks",
    rating: 4.8,
    category: "Programming",
  },
  {
    id: 2,
    title: "Personal Finance Mastery",
    instructor: "Jane Smith",
    desc: "Master budgeting, investments, and financial planning.",
    duration: "6 Weeks",
    rating: 4.6,
    category: "Finance",
  },
  {
    id: 3,
    title: "UI/UX Design Fundamentals",
    instructor: "Alex Lee",
    desc: "Design modern user interfaces with hands-on Figma projects.",
    duration: "5 Weeks",
    rating: 4.7,
    category: "Design",
  },
  {
    id: 4,
    title: "Vocational Skills: Electrician Basics",
    instructor: "Michael Kumar",
    desc: "Learn practical electrician skills with real-world projects.",
    duration: "10 Weeks",
    rating: 4.5,
    category: "Vocational",
  },
  {
    id: 5,
    title: "Python for Data Science",
    instructor: "Emily Carter",
    desc: "Analyze data and build predictive models using Python.",
    duration: "7 Weeks",
    rating: 4.9,
    category: "Programming",
  },
  {
    id: 6,
    title: "Digital Marketing Bootcamp",
    instructor: "Raj Patel",
    desc: "Learn SEO, Google Ads, and social media marketing strategies.",
    duration: "6 Weeks",
    rating: 4.6,
    category: "Marketing",
  },
  {
    id: 7,
    title: "Machine Learning with TensorFlow",
    instructor: "Sarah Johnson",
    desc: "Build machine learning models with TensorFlow and Keras.",
    duration: "8 Weeks",
    rating: 4.8,
    category: "AI & ML",
  },
  {
    id: 8,
    title: "Public Speaking & Communication",
    instructor: "David Brown",
    desc: "Overcome stage fear and speak confidently in public.",
    duration: "4 Weeks",
    rating: 4.4,
    category: "Soft Skills",
  },
  {
    id: 9,
    title: "Advanced Excel & Data Visualization",
    instructor: "Sophia Turner",
    desc: "Learn pivot tables, dashboards, and advanced Excel analytics.",
    duration: "5 Weeks",
    rating: 4.7,
    category: "Data",
  },
  {
    id: 10,
    title: "Cybersecurity Essentials",
    instructor: "Mohammed Ali",
    desc: "Protect systems against cyber attacks and data breaches.",
    duration: "7 Weeks",
    rating: 4.6,
    category: "Security",
  },
  {
    id: 11,
    title: "Creative Writing Workshop",
    instructor: "Anna White",
    desc: "Write compelling stories, blogs, and creative pieces.",
    duration: "6 Weeks",
    rating: 4.5,
    category: "Writing",
  },
  {
    id: 12,
    title: "Business Analytics with Power BI",
    instructor: "Chris Evans",
    desc: "Visualize business data and create interactive reports.",
    duration: "6 Weeks",
    rating: 4.7,
    category: "Business",
  },
  {
    id: 13,
    title: "Photography Masterclass",
    instructor: "Laura Green",
    desc: "Master DSLR settings, composition, and editing.",
    duration: "8 Weeks",
    rating: 4.6,
    category: "Art",
  },
  {
    id: 14,
    title: "Blockchain & Cryptocurrency",
    instructor: "Ethan Brooks",
    desc: "Understand blockchain technology and crypto trading basics.",
    duration: "7 Weeks",
    rating: 4.5,
    category: "Technology",
  },
  {
    id: 15,
    title: "Mobile App Development with Flutter",
    instructor: "Priya Nair",
    desc: "Build cross-platform mobile apps with Flutter and Dart.",
    duration: "9 Weeks",
    rating: 4.8,
    category: "Programming",
  },
  {
    id: 16,
    title: "Artificial Intelligence Ethics",
    instructor: "Robert King",
    desc: "Learn responsible AI development and ethical frameworks.",
    duration: "5 Weeks",
    rating: 4.4,
    category: "AI & ML",
  },
  {
    id: 17,
    title: "Music Production for Beginners",
    instructor: "Daniel Scott",
    desc: "Create, mix, and master tracks using DAWs.",
    duration: "6 Weeks",
    rating: 4.5,
    category: "Music",
  },
  {
    id: 18,
    title: "Cloud Computing with AWS",
    instructor: "Anita Sharma",
    desc: "Deploy scalable apps and learn AWS cloud fundamentals.",
    duration: "7 Weeks",
    rating: 4.7,
    category: "Cloud",
  },
  {
    id: 19,
    title: "Interior Design Basics",
    instructor: "Olivia Harris",
    desc: "Learn space planning, color theory, and modern interiors.",
    duration: "8 Weeks",
    rating: 4.6,
    category: "Design",
  },
  {
    id: 20,
    title: "Entrepreneurship & Startup Strategy",
    instructor: "Mark Wilson",
    desc: "Learn how to launch and scale a successful startup.",
    duration: "9 Weeks",
    rating: 4.8,
    category: "Business",
  },
  {
    id: 21,
    title: "Game Development with Unity",
    instructor: "Kevin Brown",
    desc: "Design and develop 2D/3D games with Unity engine.",
    duration: "10 Weeks",
    rating: 4.7,
    category: "Programming",
  },
  {
    id: 22,
    title: "Fashion Design Essentials",
    instructor: "Sophia Lopez",
    desc: "Learn fashion illustration, fabric design, and styling.",
    duration: "8 Weeks",
    rating: 4.5,
    category: "Design",
  },
  {
    id: 23,
    title: "Cooking & Culinary Arts",
    instructor: "Chef Antonio",
    desc: "Master international cuisines and cooking techniques.",
    duration: "6 Weeks",
    rating: 4.6,
    category: "Vocational",
  },
  {
    id: 24,
    title: "Robotics for Beginners",
    instructor: "Akash Verma",
    desc: "Build and program simple robots using Arduino.",
    duration: "8 Weeks",
    rating: 4.7,
    category: "Engineering",
  },
  {
    id: 25,
    title: "Graphic Design with Photoshop",
    instructor: "Rachel Kim",
    desc: "Learn photo editing, branding, and poster design.",
    duration: "5 Weeks",
    rating: 4.6,
    category: "Design",
  },
  {
    id: 26,
    title: "Data Structures & Algorithms",
    instructor: "Himanshu Gupta",
    desc: "Master coding interview concepts with DSA problems.",
    duration: "10 Weeks",
    rating: 4.9,
    category: "Programming",
  },
  {
    id: 27,
    title: "Ethical Hacking & Penetration Testing",
    instructor: "Neha Kapoor",
    desc: "Learn to hack ethically and secure networks.",
    duration: "8 Weeks",
    rating: 4.7,
    category: "Security",
  },
  {
    id: 28,
    title: "Mindfulness & Meditation",
    instructor: "Dr. Anjali Mehta",
    desc: "Reduce stress and improve focus with mindfulness.",
    duration: "4 Weeks",
    rating: 4.5,
    category: "Health",
  },
  {
    id: 29,
    title: "Digital Illustration with Procreate",
    instructor: "Lucas Martin",
    desc: "Create professional illustrations on iPad.",
    duration: "6 Weeks",
    rating: 4.6,
    category: "Art",
  },
  {
    id: 30,
    title: "Accounting for Beginners",
    instructor: "Nikita Jain",
    desc: "Learn bookkeeping, ledgers, and financial statements.",
    duration: "6 Weeks",
    rating: 4.4,
    category: "Finance",
  },
  {
    id: 31,
    title: "Foreign Language: Spanish Basics",
    instructor: "Carlos Rivera",
    desc: "Learn conversational Spanish for beginners.",
    duration: "6 Weeks",
    rating: 4.6,
    category: "Language",
  },
  {
    id: 32,
    title: "Artificial Intelligence with ChatGPT",
    instructor: "Sophia Zhang",
    desc: "Use AI tools like ChatGPT for productivity and automation.",
    duration: "5 Weeks",
    rating: 4.7,
    category: "AI & ML",
  },
  {
    id: 33,
    title: "Web3 & Decentralized Apps",
    instructor: "Arjun Malhotra",
    desc: "Build decentralized applications using Web3.js.",
    duration: "7 Weeks",
    rating: 4.6,
    category: "Technology",
  },
  {
    id: 34,
    title: "Fitness & Nutrition Coaching",
    instructor: "James Anderson",
    desc: "Learn workout planning and balanced nutrition basics.",
    duration: "6 Weeks",
    rating: 4.5,
    category: "Health",
  },
];

const CoursesPage = () => {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const navigate = useNavigate();

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(randomCourses.map((c) => c.category)))],
    []
  );

  const filteredCourses = useMemo(
    () =>
      randomCourses.filter((course) => {
        const matchSearch =
          (course.title + course.instructor + course.category)
            .toLowerCase()
            .includes(search.toLowerCase());
        const matchCat =
          activeCategory === "All" || course.category === activeCategory;
        return matchSearch && matchCat;
      }),
    [search, activeCategory]
  );

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col relative overflow-hidden">
      {/* BG blobs */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-40 -left-32 h-72 w-72 bg-emerald-500/25 blur-3xl rounded-full" />
        <div className="absolute top-32 -right-32 h-72 w-72 bg-sky-500/25 blur-3xl rounded-full" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-64 w-[28rem] bg-indigo-500/20 blur-3xl rounded-full" />
      </div>

      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="border-b border-slate-800">
          <div className="w-full px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="max-w-4xl mx-auto text-center"
            >
              <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-emerald-400/80 mb-2">
                Kushal Youth · Courses
              </p>
              <h2 className="text-3xl sm:text-5xl font-extrabold bg-gradient-to-r from-emerald-400 via-sky-400 to-cyan-300 bg-clip-text text-transparent">
                Explore Skill‑Focused Courses
              </h2>
              <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
                Programming, design, AI, finance, soft skills aur bahut kuch –
                curated list jisse students genuinely upskill kar saken.
              </p>
            </motion.div>

            {/* Search + filters */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="mt-8 max-w-4xl mx-auto space-y-4"
            >
              <div className="relative group">
                <div className="absolute -inset-[1px] bg-gradient-to-r from-emerald-500 via-sky-500 to-cyan-400 opacity-60 blur group-hover:opacity-90 transition duration-500 rounded-2xl" />
                <div className="relative flex items-center gap-2 bg-slate-900/85 rounded-2xl px-4 py-2.5 border border-slate-800">
                  <LuSearch className="text-emerald-300 text-lg" />
                  <input
                    type="text"
                    placeholder="Search by course, category, instructor…"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full bg-transparent focus:outline-none text-sm sm:text-base placeholder:text-slate-500 text-slate-50"
                  />
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-2 text-xs sm:text-sm">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3 py-1.5 rounded-full border transition ${
                      activeCategory === cat
                        ? "bg-emerald-500 text-white border-emerald-400 shadow-md shadow-emerald-500/40"
                        : "bg-slate-900/80 border-slate-700 text-slate-200 hover:border-emerald-400/60"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Courses grid */}
        <section className="border-b border-slate-800">
          <div className="w-full px-4 sm:px-6 lg:px-10 py-10 sm:py-14">
            <div className="max-w-6xl mx-auto">
              <p className="text-xs sm:text-sm text-slate-400 mb-4">
                Showing{" "}
                <span className="text-emerald-300 font-semibold">
                  {filteredCourses.length}
                </span>{" "}
                courses
                {activeCategory !== "All" && <> in {activeCategory}</>}
              </p>

              <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-7">
                {filteredCourses.map((course, index) => (
                  <motion.div
                    key={course.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.03, duration: 0.4 }}
                    whileHover={{ y: -6, scale: 1.02 }}
                    className="group relative"
                  >
                    <div className="absolute -inset-[1px] bg-gradient-to-br from-emerald-400 via-sky-400 to-cyan-400 opacity-0 group-hover:opacity-80 blur-lg transition duration-500 rounded-2xl" />

                    <div className="relative h-full bg-slate-900/85 border border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-col shadow-[0_18px_40px_rgba(15,23,42,0.9)]">
                      <div className="flex items-center justify-between mb-2">
                        <span className="px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-semibold bg-slate-950/80 border border-emerald-400/50 text-emerald-200">
                          {course.category}
                        </span>
                        <span className="flex items-center text-amber-300 text-xs sm:text-sm font-semibold">
                          <FaStar className="mr-1 text-amber-400" />
                          {course.rating}
                        </span>
                      </div>

                      <h3 className="font-semibold text-base sm:text-lg text-slate-50">
                        {course.title}
                      </h3>
                      <p className="mt-1 text-[11px] sm:text-xs text-slate-400">
                        by {course.instructor}
                      </p>

                      <p className="mt-3 text-xs sm:text-sm text-slate-300 line-clamp-3">
                        {course.desc}
                      </p>

                      <div className="mt-3 flex items-center justify-between text-[11px] sm:text-xs text-slate-400">
                        <span className="px-2 py-1 rounded-full bg-slate-950/80 border border-slate-700">
                          {course.duration}
                        </span>
                        <span className="text-emerald-300/90">
                          Live · Projects · Certificate
                        </span>
                      </div>

                      <motion.button
                        onClick={() => navigate(`/course/detail/${course.id}`)}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className="mt-4 w-full relative overflow-hidden rounded-xl bg-gradient-to-r from-emerald-500 via-sky-500 to-cyan-400 text-white py-2.5 text-sm sm:text-base font-medium shadow-lg shadow-emerald-500/30"
                      >
                        <span className="relative z-10">View Details</span>
                        <span className="pointer-events-none absolute inset-0 translate-x-[-120%] bg-gradient-to-r from-transparent via-white/45 to-transparent opacity-0 group-hover:opacity-100 group-hover:translate-x-[120%] transition duration-700" />
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </div>

              {filteredCourses.length === 0 && (
                <p className="mt-10 text-center text-slate-400 text-sm">
                  No courses found. Try another keyword or category.
                </p>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default CoursesPage;
