import { courses } from "../../data/courses";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const TrendingCourses = () => {
  const navigate = useNavigate();
  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      {/* Heading */}
      <motion.div
        className="text-center mb-14"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <h2 className="text-lg text-blue-600 font-semibold uppercase tracking-wide relative inline-block">
          Trending Now
          <span className="absolute left-0 -bottom-1 w-full h-1 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full"></span>
        </h2>
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mt-4">
          Explore what's growing in popularity
        </h1>
        <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-lg">
          Discover the courses and programs that learners are enrolling in the
          most right now.
        </p>
      </motion.div>

      {/* Course Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
        {courses.map((course, index) => (
          <motion.div
            key={index}
            className="bg-white rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
            whileHover={{ scale: 1.05 }}
          >
            {/* Image */}
            <div className="relative">
              <img
                src={course.image}
                alt={course.title}
                className="rounded-t-2xl w-full h-44 object-cover"
              />
              {course.badge && (
                <span className="absolute top-3 right-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs px-3 py-1 rounded-full shadow-md">
                  {course.badge}
                </span>
              )}
            </div>

            {/* Content */}
            <div className="p-5 flex flex-col flex-grow">
              <p className="text-sm text-gray-500">{course.provider}</p>
              <h3 className="text-lg font-bold text-gray-800 mt-1 line-clamp-2">
                {course.title}
              </h3>
              <p className="text-sm text-blue-600 mt-2 font-medium">
                Build toward a degree
              </p>
              <p className="text-sm text-gray-500 mt-1">{course.tag}</p>

              <Link to={`/course/detail/${course.id}`} className="mt-auto">
                <motion.button
                  className="mt-6 w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-2.5 rounded-xl font-semibold hover:shadow-lg transition"
                  whileTap={{ scale: 0.95 }}
                >
                  Enroll Now
                </motion.button>
              </Link>
            </div>
          </motion.div>
        ))}
      </div>

      {/* View All Button */}
      <motion.div
        className="mt-14 flex justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <button onClick={() => navigate("/courses")} className="px-8 py-3 border-2 border-blue-600 text-blue-600 rounded-xl font-semibold hover:bg-gradient-to-r hover:from-blue-600 hover:to-indigo-600 hover:text-white transition-all duration-300">
          View All →
        </button>
      </motion.div>
    </div>
  );
};

export default TrendingCourses;
