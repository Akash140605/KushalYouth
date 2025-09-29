import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const DirectQuizReport = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const reportData = location.state;

  useEffect(() => {
    if (!reportData) return;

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
          if (result.isConfirmed) {
            navigate("/", { replace: true });
          } else {
            window.history.pushState(null, "", window.location.href);
          }
        });
      } else {
        navigate("/", { replace: true });
      }
    };

    window.addEventListener("popstate", handleBack);
    return () => window.removeEventListener("popstate", handleBack);
  }, [reportData, navigate]);

  if (!reportData) {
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

  const { user, title, totalMarks, score, timeTaken, selectedAnswers, skippedQuestions, questions } = reportData;

  const attemptedCount = Object.keys(selectedAnswers).length;
  const skippedCount = skippedQuestions.length;

  const formatTime = (secs) => {
    const minutes = String(Math.floor(secs / 60)).padStart(2, "0");
    const seconds = String(secs % 60).padStart(2, "0");
    return `${minutes}m : ${seconds}s`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-100 via-purple-100 to-pink-100 py-12 print:bg-white print:p-0 print:shadow-none">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-10 print:p-4 print:rounded-none print:shadow-none">
        
        {/* Success Banner */}
        <div className="bg-green-200 text-green-800 font-semibold rounded-lg p-4 mb-8 text-center shadow print:bg-gray-100 print:text-black">
          ✅ Your quiz was successfully submitted! 📚
        </div>

        <h1 className="text-3xl font-extrabold text-center text-purple-700 mb-8 print:text-black">
          🎓 Quiz Report Summary
        </h1>

        {/* Participant Info */}
        <div className="bg-gray-50 shadow rounded-lg p-6 mb-8 print:bg-white print:shadow-none">
          <h2 className="text-2xl font-semibold mb-4 text-gray-700">📌 Participant Info</h2>
          <p><span className="font-semibold">👤 Name:</span> {user.fullName}</p>
          <p><span className="font-semibold">📧 Email:</span> {user.email}</p>
        </div>

        {/* Quiz Info */}
        <div className="bg-gray-50 shadow rounded-lg p-6 mb-8 print:bg-white print:shadow-none">
          <h2 className="text-2xl font-semibold mb-4 text-gray-700">📝 Quiz Details</h2>
          <p><span className="font-semibold">📚 Quiz Title:</span> {title}</p>
          <p><span className="font-semibold">🧾 Total Marks:</span> {totalMarks}</p>
          <p><span className="font-semibold">🏆 Your Score:</span> {score}</p>
          <p><span className="font-semibold">⏱ Time Taken:</span> {formatTime(timeTaken)}</p>
        </div>

        {/* Quiz Stats */}
        <div className="bg-gray-50 shadow rounded-lg p-6 grid grid-cols-1 md:grid-cols-2 gap-6 text-center print:bg-white print:shadow-none">
          <div className="bg-green-100 p-4 rounded-lg shadow print:bg-gray-100 print:shadow-none">
            <p className="text-xl font-semibold text-green-700">✅ Attempted</p>
            <p className="text-2xl font-bold">{attemptedCount} / {questions.length}</p>
          </div>

          <div className="bg-yellow-100 p-4 rounded-lg shadow print:bg-gray-100 print:shadow-none">
            <p className="text-xl font-semibold text-yellow-700">⏩ Skipped</p>
            <p className="text-2xl font-bold">{skippedCount}</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center gap-6 mt-10 print:hidden">
          <button
            onClick={() => navigate("/", { replace: true })}
            className="px-6 py-3 bg-purple-600 text-white rounded-xl font-semibold hover:bg-purple-700 transition"
          >
            ⬅ Back to Home
          </button>

          <button
            onClick={() => window.print()}
            className="px-6 py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition"
          >
            🖨️ Print Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default DirectQuizReport;
