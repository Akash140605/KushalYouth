import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const DirectHindiReport = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const data = location.state;

  useEffect(() => {
    if (!data) return;

    window.history.pushState(null, "", window.location.href);

    let askedOnce = false;

    const handleBack = () => {
      if (!askedOnce) {
        askedOnce = true;
        Swal.fire({
          icon: "warning",
          title: "⚠️ Are you sure?",
          text: "Going back will leave the report. You will be redirected to Home.",
          showCancelButton: true,
          confirmButtonText: "Leave",
          cancelButtonText: "Stay",
        }).then((result) => {
          if (result.isConfirmed) navigate("/", { replace: true });
          else window.history.pushState(null, "", window.location.href);
        });
      } else {
        navigate("/", { replace: true });
      }
    };

    window.addEventListener("popstate", handleBack);
    return () => window.removeEventListener("popstate", handleBack);
  }, [data, navigate]);

  if (!data) {
    return (
      <div className="text-center mt-10">
        <p className="text-xl font-semibold">No report data available!</p>
        <button
          onClick={() => navigate("/", { replace: true })}
          className="mt-4 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
        >
          Go to Home
        </button>
      </div>
    );
  }

  const {
    user = {},
    score = 0,
    timeTaken = 0,
    totalMarks,
    questions = [],
    skippedQuestions = [],
    title = "Quiz",
  } = data;

  // Calculate total marks if not provided
  const totalMarksCalc =
    totalMarks || questions.reduce((acc, q) => acc + (q.marks || 1), 0);

  const attemptedCount = questions.length - skippedQuestions.length;

  const formatTime = (secs) => {
    const minutes = String(Math.floor(secs / 60)).padStart(2, "0");
    const seconds = String(secs % 60).padStart(2, "0");
    return `${minutes}:${seconds}`;
  };

  return (
    <div className="max-w-3xl mx-auto p-6 md:p-12 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-extrabold mb-8 text-center text-purple-700">
        🎉 {title} - Report
      </h1>

      {/* User Info */}
      <div className="bg-white shadow-lg rounded-xl p-6 mb-6">
        <h2 className="text-xl font-bold mb-3 text-gray-700">📌 Participant Info</h2>
        <p>
          <span className="font-semibold">👤 Name:</span> {user.name || "Anonymous"}
        </p>
        <p>
          <span className="font-semibold">📧 Email:</span> {user.email || "N/A"}
        </p>
        <p>
          <span className="font-semibold">📱 Phone:</span> {user.phoneNumber || "N/A"}
        </p>
      </div>

      {/* Score & Stats */}
      <div className="bg-white shadow-lg rounded-xl p-6 mb-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-center">
        <p className="text-lg font-semibold text-green-600">
          ✅ Score: {score} / {totalMarksCalc}
        </p>
        <p className="text-lg font-semibold text-blue-600">
          ⏱ Time Taken: {formatTime(timeTaken)}
        </p>
        <p className="text-lg font-semibold text-purple-600">
          📖 Attempted: {attemptedCount} / {questions.length}
        </p>
        <p className="text-lg font-semibold text-yellow-600">
          ⏩ Skipped: {skippedQuestions.length}
        </p>
      </div>

      {/* Back Button */}
      <div className="text-center mt-10">
        <button
          onClick={() => navigate("/", { replace: true })}
          className="px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition"
        >
          ⬅ Back to Home
        </button>
      </div>
    </div>
  );
};

export default DirectHindiReport;
