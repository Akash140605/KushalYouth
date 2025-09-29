import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const UpcomingQuizBanner = ({
  quizSchedule,
  registrationDeadline,
  totalQuestions,
  onRegisterClick,
}) => {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());

  if (!quizSchedule || !quizSchedule.start) {
    return (
      <div className="p-6 bg-yellow-100 text-yellow-700 rounded-xl shadow-md text-center">
        ⚠️ Quiz schedule not available
      </div>
    );
  }

  const quizStart = new Date(quizSchedule.start);
  const quizEnd = new Date(
    quizStart.getTime() + (quizSchedule.durationMinutes || 0) * 60 * 1000
  );
  const registrationDeadlineDate = registrationDeadline
    ? new Date(registrationDeadline)
    : null;

  const isActive = currentTime >= quizStart && currentTime <= quizEnd;
  const notStarted = currentTime < quizStart;
  const ended = currentTime > quizEnd;

  const remainingSeconds = notStarted
    ? Math.floor((quizStart - currentTime) / 1000)
    : isActive
    ? Math.floor((quizEnd - currentTime) / 1000)
    : 0;

  const formatTime = (secs) => {
    const days = Math.floor(secs / (3600 * 24));
    const hours = Math.floor((secs % (3600 * 24)) / 3600);
    const minutes = Math.floor((secs % 3600) / 60);
    const seconds = secs % 60;
    return `${days}d ${hours.toString().padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  };

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleAttemptQuiz = () => {
    navigate(`/attempting-quiz/${quizSchedule.courseId}`);
  };

  const registrationOpen =
    registrationDeadlineDate && currentTime < registrationDeadlineDate;

  return (
    <div className="bg-gradient-to-r from-blue-100 via-blue-200 to-blue-300 text-gray-900 p-6 rounded-3xl shadow-lg flex flex-col md:flex-row justify-between items-center gap-6 border border-blue-200">
      
      {/* Left Section */}
      <div className="w-full md:w-2/3 space-y-4 text-center md:text-left">
        <h1 className="text-2xl md:text-3xl font-extrabold text-blue-900 flex items-center justify-center md:justify-start gap-2">
          🎯 {ended ? "Quiz Ended" : "Upcoming Quiz"}
        </h1>

        <h2 className="text-xl md:text-2xl font-semibold text-blue-800">
          {quizSchedule.title}
        </h2>

        <p className="text-sm opacity-90">
          📝 Celebrate Hindi Diwas with this exciting quiz – {totalQuestions}{" "}
          questions, 2 marks each.
        </p>

        <p className="text-sm opacity-90">📚 Total Questions: {totalQuestions}</p>

        {notStarted && registrationOpen && (
          <button
            onClick={onRegisterClick}
            className="mt-3 px-5 py-2 bg-blue-500 text-white font-semibold rounded-lg shadow-md hover:bg-blue-600 transition-all w-full md:w-auto"
          >
            ✅ Register Now
          </button>
        )}

        {isActive && (
          <button
            onClick={handleAttemptQuiz}
            className="mt-3 px-5 py-2 bg-blue-400 text-white font-semibold rounded-lg shadow-md hover:bg-blue-500 transition-all w-full md:w-auto"
          >
            🚀 Attempt Quiz Now
          </button>
        )}

        {ended && (
          <div className="mt-3 px-5 py-2 bg-gray-500 text-white font-semibold rounded-lg shadow-md w-full md:w-auto text-center">
            ❌ Quiz has Ended
          </div>
        )}
      </div>

      {/* Countdown or Ended Message */}
      {notStarted && (
        <div className="w-full md:w-1/3 bg-gradient-to-tr from-orange-200 via-orange-300 to-yellow-200 p-5 rounded-2xl shadow-md text-gray-900 text-center flex flex-col items-center animate-pulse">
          <p className="text-lg font-semibold opacity-90">⏳ Starts In</p>
          <h1 className="text-3xl md:text-4xl font-extrabold mt-2 tracking-wider drop-shadow-sm">
            {formatTime(remainingSeconds)}
          </h1>
        </div>
      )}

      {ended && (
        <div className="w-full md:w-1/3 bg-gradient-to-tr from-gray-300 via-gray-400 to-gray-500 p-5 rounded-2xl shadow-md text-white text-center flex flex-col items-center">
          <p className="text-lg font-semibold opacity-90">
            🕒 This quiz has already ended.
          </p>
        </div>
      )}
    </div>
  );
};

export default UpcomingQuizBanner;
