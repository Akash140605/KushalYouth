import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";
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
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="relative text-center py-16 sm:py-20 px-4 overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, scale: 1.05 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 bg-gradient-to-r from-blue-200 via-purple-200 to-blue-300 opacity-70 animate-pulse"
        />
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative text-3xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-purple-600"
        >
          Explore Courses
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-4 text-base sm:text-lg text-gray-700 max-w-2xl mx-auto px-2"
        >
          Upgrade your skills with curated courses across multiple domains. Learn
          from top instructors and boost your career.
        </motion.p>
      </section>

      {/* Course Cards */}
      <section className="px-4 sm:px-8 py-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8">
        {randomCourses
          .filter((course) =>
            course.title.toLowerCase().includes(search.toLowerCase())
          )
          .map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl border border-gray-100 transition flex flex-col"
              whileHover={{ scale: 1.03 }}
            >

              {/* Course Info */}
              <div className="p-4 flex flex-col flex-grow">
                <h3 className="font-bold text-lg sm:text-xl text-gray-800">
                  {course.title}
                </h3>
                <p className="text-sm text-gray-600">{course.instructor}</p>
                <p className="text-sm text-gray-700 mt-2 line-clamp-2">
                  {course.desc}
                </p>

                <div className="flex justify-between items-center mt-3 sm:mt-4">
                  <span className="flex items-center text-yellow-500 font-semibold text-sm sm:text-base">
                    <FaStar className="mr-1" /> {course.rating}
                  </span>
                  <span className="text-xs sm:text-sm text-gray-500">
                    {course.duration}
                  </span>
                </div>

                <motion.button
                  onClick={()=>navigate(`/course/detail/${course.id}`)}
                  whileHover={{ scale: 1.05 }}
                  className="mt-4 w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 rounded-xl shadow hover:opacity-90 transition text-sm sm:text-base"
                >
                  View Details
                </motion.button>
              </div>
            </motion.div>
          ))}
      </section>

      <Footer />
    </div>
  );
};

export default CoursesPage;
