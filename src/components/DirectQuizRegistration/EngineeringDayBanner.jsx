import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { mockPapers } from "../../data/mockPaper";

const EngineeringDayBanner = () => {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [quizData, setQuizData] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [checking, setChecking] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const engineersDayQuizConfig = {
    start: "2025-09-15T12:00:00",
    durationMinutes: 20,
    registrationLink: "/registration-form",
    registrationDeadline: "2025-09-15T11:58:00",
    courseId: 35,
  };

  const engQuizStart = new Date(engineersDayQuizConfig.start);
  const engQuizEnd = new Date(
    engQuizStart.getTime() + engineersDayQuizConfig.durationMinutes * 60 * 1000
  );
  const engRegDeadline = new Date(engineersDayQuizConfig.registrationDeadline);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!quizData) {
      const engQuiz = mockPapers.find((q) => q.courseId === 35);
      if (engQuiz) setQuizData(engQuiz);
    }
  }, [quizData]);

  const engRemainingRegSecs = Math.max(
    0,
    Math.floor((engRegDeadline - currentTime) / 1000)
  );
  const engRemainingQuizSecs = Math.max(
    0,
    Math.floor((engQuizStart - currentTime) / 1000)
  );

  const formatTime = (secs) => {
    const days = Math.floor(secs / (3600 * 24));
    const hours = Math.floor((secs % (3600 * 24)) / 3600);
    const minutes = Math.floor((secs % 3600) / 60);
    const seconds = secs % 60;
    return `${days}d ${hours.toString().padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  };

  const hasQuizStarted = currentTime >= engQuizStart;
  const hasQuizEnded = currentTime > engQuizEnd;
  const isRegistrationOpen = currentTime <= engRegDeadline;

  const showRegistrationButton = !hasQuizStarted && isRegistrationOpen;
  const showAttemptButton = hasQuizStarted && !hasQuizEnded;
  const showRegistrationClosed = !hasQuizStarted && !isRegistrationOpen;

  const handleAttemptQuiz = async () => {
    if (!emailOrPhone.trim()) {
      setErrorMessage("Please enter email or class roll number");
      return;
    }
    setChecking(true);
    setErrorMessage("");

    try {
      const res = await axios.get(
        `https://kushalyouth.com/API/fetch_registrations.php`
      );
      const users = res.data?.users || [];
      const matchedUser = users.find(
        (u) =>
          u.email === emailOrPhone.trim() ||
          u.classRollNumber === emailOrPhone.trim()
      );

      if (matchedUser) {
        sessionStorage.setItem(
          "engineeringDayQuiz",
          JSON.stringify({
            courseId: quizData.courseId,
            startTime: engQuizStart.getTime(),
            endTime: engQuizEnd.getTime(),
            user: matchedUser,
          })
        );
        navigate(`/attempt-quiz/${quizData.courseId}`);
      } else {
        setErrorMessage("You are not registered for this quiz");
      }
    } catch (err) {
      setErrorMessage("Error checking registration. Please try again.");
      console.error(err);
    } finally {
      setChecking(false);
    }
  };

  return (
    <div className="max-w-[68rem] mx-auto p-6 md:p-8 space-y-12 font-sans relative bg-gradient-to-tr from-yellow-50 via-yellow-100 to-yellow-200 text-gray-900 shadow-2xl flex flex-col md:flex-row justify-between items-start gap-6 overflow-hidden ">
      {[...Array(10)].map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-yellow-300 opacity-20 animate-bounce-slow"
          style={{
            width: `${Math.random() * 60 + 20}px`,
            height: `${Math.random() * 60 + 20}px`,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        />
      ))}

      <div className="w-full md:w-auto flex flex-col md:absolute md:top-4 md:right-4 bg-red-200 text-red-900 px-3 py-2 shadow-md text-xs sm:text-sm font-bold text-center md:text-left rounded-lg z-10">
        {!hasQuizStarted && (
          <div>⏳ Quiz starts in: {formatTime(engRemainingQuizSecs)}</div>
        )}
        {isRegistrationOpen && !hasQuizStarted && (
          <div>📝 Registration ends in: {formatTime(engRemainingRegSecs)}</div>
        )}
        {hasQuizStarted && !hasQuizEnded && (
          <div>
            🔥 Quiz ends in:{" "}
            {formatTime(
              Math.max(0, Math.floor((engQuizEnd - currentTime) / 1000))
            )}
          </div>
        )}
      </div>

      <div className="w-full md:w-2/3 space-y-4 text-center md:text-left z-10">
        <h1 className="text-2xl md:text-3xl font-extrabold drop-shadow-lg flex items-center justify-center md:justify-start gap-2">
          {hasQuizStarted && !hasQuizEnded
            ? "🔥 Ongoing Quiz"
            : hasQuizEnded
            ? "⏹ Quiz Ended"
            : "⏳ Upcoming Quiz"}
          {!hasQuizEnded && (
            <span className="relative rounded-3xl inline-block">
              <span className="absolute inline-flex h-3 w-3 rounded-full bg-red-500 opacity-75 animate-blink"></span>
            </span>
          )}
        </h1>

        {quizData ? (
          <>
            <h2 className="text-xl font-semibold">{quizData.title}</h2>
            <p className="text-sm opacity-80">
              📚 Total Questions: {quizData.totalQuestions} ⏱️ Time:{" "}
              {engineersDayQuizConfig.durationMinutes} mins
            </p>

            {showRegistrationButton && (
              <button
                onClick={() =>
                  navigate(engineersDayQuizConfig.registrationLink)
                }
                className="w-full md:w-auto px-4 py-2 bg-green-500 text-white font-bold shadow-lg hover:scale-105 hover:bg-green-600 transition-all duration-300 text-sm sm:text-base mt-2 rounded-lg"
              >
                📝 Register Now
              </button>
            )}

            {showAttemptButton && (
              <button
                onClick={() => setShowModal(true)}
                className="w-full md:w-auto px-4 py-2 bg-yellow-500 text-blue-900 font-bold shadow-lg hover:scale-105 hover:bg-yellow-600 transition-all duration-300 text-sm sm:text-base mt-2 rounded-lg"
              >
                🚀 Attempt Now
              </button>
            )}

            {showRegistrationClosed && (
              <div className="text-red-600 font-bold text-sm sm:text-base py-2 px-4 bg-red-100 shadow-md text-center mt-2 rounded-lg">
                Registration Closed
              </div>
            )}
          </>
        ) : (
          <p className="text-gray-500">
            Quiz will be available once it starts.
          </p>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70 backdrop-blur-sm">
          <div className="bg-gray-900 text-white shadow-xl p-6 w-11/12 max-w-md relative">
            <h2 className="text-2xl font-bold mb-4 text-center">
              Enter Registered Email or Phone
            </h2>
            <input
              type="text"
              placeholder="Enter your registered Email or Phone"
              value={emailOrPhone}
              onChange={(e) => setEmailOrPhone(e.target.value)}
              className="w-full px-4 py-2 bg-white text-gray-900 border border-gray-300 focus:outline-none mb-4"
              style={{ borderRadius: "0px" }}
            />
            {errorMessage && (
              <p className="text-red-500 mb-2">{errorMessage}</p>
            )}
            <div className="flex justify-between gap-2">
              <button
                onClick={() => setShowModal(false)}
                className="w-1/2 px-4 py-2 bg-gray-600 hover:bg-gray-700 font-semibold transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleAttemptQuiz}
                disabled={checking}
                className="w-1/2 px-4 py-2 bg-yellow-500 text-blue-900 font-bold hover:bg-yellow-600 transition-all"
              >
                {checking ? "Checking..." : "Proceed"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EngineeringDayBanner;
