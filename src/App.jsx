// src/App.jsx
import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { createBrowserRouter, RouterProvider, Navigate, useNavigate } from "react-router-dom";
import { checkExpiry } from "./redux/authSlice";

// ---------- AUTH ----------
import Login from "./components/Auth/LoginPage";
import Signup from "./components/Auth/SignupPage";

// ---------- PUBLIC PAGES ----------
import HomePage from "./components/HomePage";
import About from "./components/HomePage/AboutPage";
import Blog from "./components/HomePage/BlogPage";
import Contact from "./components/HomePage/ContactPage";
import Gallery from "./components/HomePage/Gallery";
import TermsAndConditions from "./components/Quiz/TermAndCondition";
import NotFound from "./components/HomePage/NotFound";

// ---------- COURSES ----------
import CoursesPage from "./components/Courses/Coureses";
import ComingSoonPage from "./components/Courses/UpcomingMassagePage";

// ---------- QUIZZES ----------
import QuizList from "./components/Quiz/Quiz";
import QuizQuestion from "./components/Quiz/QuizTest";
import QuizResult from "./components/Quiz/QuizResult";
import QuizRegistration from "./components/Quiz/QuizRegistration";
import QuizReportCard from "./components/Quiz/QuizReportCard";
import Submitted from "./components/Quiz/Submitted";

// ---------- DIRECT QUIZ ----------
import RegistrationForm from "./components/DirectQuizRegistration/RegistrationForm";
import AttemptQuiz from "./components/DirectQuizRegistration/AttemptQuiz";
import DirectQuizReportCard from "./components/DirectQuizRegistration/DirectQuizReportCard";

// ---------- HINDI QUIZ ----------
import AttemptHindiQuiz from "./components/HindiDiwas/AttemptHindiQuiz";
import DirectHindiReport from "./components/HindiDiwas/DirectHindiReport";

// ---------- ADMIN ----------
import AdminDash from "./components/Admin/AdminDash";
import QuizRegistrationForm from "./components/QuizRegistrationForm";

// ---------- Quiz Schedule ----------
const quizSchedule = {
  title: "हिंदी दिवस क्विज़ प्रतियोगिता",
  start: "2025-09-06T22:19:00",
  durationMinutes: 65,
  courseId: "16",
};

const registrationDeadline = "2025-09-15T11:58:00";

// ---------- Protected Registration Route ----------
const ProtectedRegistrationRoute = ({ children }) => {
  const currentTime = new Date();
  const regDeadline = new Date(registrationDeadline);

  if (currentTime > regDeadline) {
    return <Navigate to="/registration-closed" replace />;
  }

  return children;
};

// ---------- Registration Closed Page with Back Button ----------
const RegistrationClosedPage = () => {
  const navigate = useNavigate();

  return (
    <div className="text-center mt-10">
      <h1 className="text-3xl font-bold text-red-600">🚫 Registration Closed</h1>
      <p className="mt-4 text-gray-700">
        Sorry, the registration deadline has passed.
      </p>

      <button
        onClick={() => navigate("/")}
        className="mt-6 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all"
      >
        🔙 Back to Home
      </button>
    </div>
  );
};

// ---------------------- ROUTES ----------------------
const appRouter = createBrowserRouter([
  { path: "/", element: <HomePage /> },
  { path: "/about", element: <About /> },
  { path: "/blog", element: <Blog /> },
  { path: "/contact", element: <Contact /> },
  { path: "/gallery", element: <Gallery /> },
  { path: "/terms", element: <TermsAndConditions /> },
  { path: "/admin", element: <AdminDash /> },
  { path: "/courses", element: <CoursesPage /> },
  { path: "/course/detail/:id", element: <ComingSoonPage /> },

  // Quiz Routes
  { path: "/quizzes", element: <QuizList quizSchedule={quizSchedule} registrationDeadline={registrationDeadline} /> },
  { path: "/quiz-registration", element: <QuizRegistrationForm/> },
  { path: "/attempting-quiz/:id", element: <QuizQuestion /> },
  { path: "/result/:quizId", element: <QuizResult /> },
  { path: "/report/:quizId", element: <QuizReportCard /> },
  { path: "/submitted", element: <Submitted /> },

  // Direct Quiz Routes with Protected Registration
  {
    path: "/registration-form",
    element: (
      <ProtectedRegistrationRoute>
        <RegistrationForm />
      </ProtectedRegistrationRoute>
    ),
  },
  { path: "/registration-closed", element: <RegistrationClosedPage /> },
  { path: "/attempt-quiz/:courseId", element: <AttemptQuiz /> },
  { path: "/direct-report/:quizId", element: <DirectQuizReportCard /> },

  // Hindi Quiz Routes
  { path: "/attempt-round2quiz/:courseId", element: <AttemptHindiQuiz /> },
  { path: "/direct-hindireport/:id", element: <DirectHindiReport /> },

  // Auth Routes
  { path: "/login", element: <Login /> },
  { path: "/signup", element: <Signup /> },

  // Fallback
  { path: "*", element: <NotFound /> },
]);

// ---------------------- APP ----------------------
function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(checkExpiry()); // Local expiry check

    // ✅ Version-based storage clearing
    const version = import.meta.env.VITE_APP_VERSION || "1.0.0";
    const lastVersion = localStorage.getItem("_app_version");

    if (lastVersion !== version) {
      console.log(`🔄 Version changed from ${lastVersion} to ${version}`);
      localStorage.clear();
      sessionStorage.clear();
      localStorage.setItem("_app_version", version);
      console.log("✅ Storage cleared due to version update");
    }
  }, [dispatch]);

  return <RouterProvider router={appRouter} />;
}

export default App;
