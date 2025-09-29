import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const HindiDiwasQuizBanner = () => {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());

  const [verifyModalOpen, setVerifyModalOpen] = useState(false);
  const [secretKeyModalOpen, setSecretKeyModalOpen] = useState(false); // show only on attempt
  const [enteredKey, setEnteredKey] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [verificationResult, setVerificationResult] = useState(null);
  const [verificationMessage, setVerificationMessage] = useState("");

  const SECRET_KEY = "KUSHAL30";

  const quizSchedule = {
    title: "Technical Quiz Round 2",
    start: "2025-09-22T12:50:00",
    durationMinutes: 6,
    courseId: 36,
    quizId: 36,
    totalQuestions: 20,
  };

  const registrationDeadline = "2025-09-13T23:59:59";

  const quizStart = new Date(quizSchedule.start);
  const quizEnd = new Date(
    quizStart.getTime() + quizSchedule.durationMinutes * 60 * 1000
  );
  const registrationDeadlineDate = new Date(registrationDeadline);

  const isActive = currentTime >= quizStart && currentTime <= quizEnd;
  const notStarted = currentTime < quizStart;
  const ended = currentTime > quizEnd;
  const registrationOpen = currentTime < registrationDeadlineDate;

  const remainingSecondsToStart = Math.max(
    0,
    Math.floor((quizStart - currentTime) / 1000)
  );
  const remainingSecondsToEnd = Math.max(
    0,
    Math.floor((quizEnd - currentTime) / 1000)
  );
  const remainingSecondsToRegister = Math.max(
    0,
    Math.floor((registrationDeadlineDate - currentTime) / 1000)
  );

  const formatTime = (secs) => {
    if (isNaN(secs) || secs < 0) return "00:00:00";
    const hours = Math.floor(secs / 3600);
    const minutes = Math.floor((secs % 3600) / 60);
    const seconds = secs % 60;
    return `${hours.toString().padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  };

  const handleRegister = () =>
    navigate("/quiz-registration", { state: { quizSchedule } });

  const handleAttemptQuiz = () => {
    if (!isActive) {
      if (notStarted) alert("⚠️ Quiz has not started yet! Please wait.");
      else if (ended) alert("⚠️ Quiz has already ended!");
      return;
    }

    // Show secret key modal first
    setEnteredKey("");
    setSecretKeyModalOpen(true);
  };

  const handleSecretKeySubmit = () => {
    if (enteredKey.trim() === SECRET_KEY) {
      setSecretKeyModalOpen(false);
      // After key correct, show verification modal
      setName("");
      setEmail("");
      setPhoneNumber("");
      setVerificationResult(null);
      setVerificationMessage("");
      setVerifyModalOpen(true);
    } else {
      alert("❌ Invalid secret key! Please try again.");
    }
  };

  const startQuiz = async () => {
    if (!name.trim() || !email.trim() || !phoneNumber.trim()) {
      setVerificationResult("error");
      setVerificationMessage("⚠️ All fields are required!");
      return;
    }

    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phoneNumber)) {
      setVerificationResult("error");
      setVerificationMessage("⚠️ Phone number must be 10 digits.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setVerificationResult("error");
      setVerificationMessage("⚠️ Please enter a valid email address.");
      return;
    }

    try {
      const res = await axios.post(
        "https://kushalyouth.com/API/start_quiz.php",
        {
          quiz_id: quizSchedule.quizId,
          name: name.trim(),
          email: email.trim(),
          phone_number: phoneNumber.trim(),
        }
      );

      if (res.data.success) {
        sessionStorage.setItem(
          "hindiQuiz",
          JSON.stringify({
            user: { name, email, phoneNumber },
            startTime: quizStart.getTime(),
            duration: quizSchedule.durationMinutes * 60,
          })
        );

        setVerificationResult("success");
        setVerificationMessage("✅ Quiz started! Redirecting...");
        setTimeout(() => {
          setVerifyModalOpen(false);
          navigate(`/attempt-round2quiz/${quizSchedule.courseId}`);
        }, 1500);
      } else {
        setVerificationResult("error");
        setVerificationMessage("❌ " + res.data.message);
      }
    } catch (error) {
      console.error(error);
      setVerificationResult("error");
      setVerificationMessage("❌ Something went wrong.");
    }
  };

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 space-y-12 font-sans relative">
      {/* Secret Key Modal */}
      {secretKeyModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="bg-gray-900 text-white p-6 w-11/12 max-w-md rounded-2xl shadow-2xl"
          >
            <h2 className="text-xl font-bold mb-4">Enter Secret Key</h2>
            <input
              type="text"
              placeholder="Enter Secret Key"
              className="w-full px-4 py-2 mb-4 rounded-lg border bg-gray-800 text-white"
              value={enteredKey}
              onChange={(e) => setEnteredKey(e.target.value)}
            />
            <button
              onClick={handleSecretKeySubmit}
              className="w-full bg-yellow-400 text-gray-900 py-2 font-semibold rounded-lg hover:bg-yellow-500 transition"
            >
              Submit
            </button>
          </motion.div>
        </div>
      )}

      {/* Quiz Banner */}
      <div
        className={`relative bg-gradient-to-tr ${
          ended
            ? "from-gray-600 via-gray-500 to-gray-400"
            : "from-blue-500 via-blue-400 to-blue-300"
        } text-white p-6 shadow-2xl flex flex-col md:flex-row justify-between items-start gap-6`}
      >
        <div className="w-full md:w-auto flex flex-col gap-2 bg-yellow-400 text-blue-900 px-3 py-2 shadow-md text-xs sm:text-sm font-bold text-center md:text-left md:absolute md:top-4 md:right-4 rounded-lg">
          {registrationOpen && !isActive && (
            <div>
              📝 Registration ends in: {formatTime(remainingSecondsToRegister)}
            </div>
          )}
          {notStarted && (
            <div>⏳ Quiz starts in: {formatTime(remainingSecondsToStart)}</div>
          )}
          {isActive && !ended && (
            <div>🔥 Quiz ends in: {formatTime(remainingSecondsToEnd)}</div>
          )}
        </div>

        <div className="w-full md:w-2/3 space-y-4 text-center md:text-left">
          <h1 className="text-2xl md:text-3xl font-extrabold flex items-center justify-center md:justify-start gap-2 drop-shadow-lg">
            {isActive
              ? "🔥 Ongoing Quiz"
              : ended
              ? "⏹ Quiz Ended"
              : "⏳ Upcoming Quiz"}
          </h1>
          <h2 className="text-xl font-semibold drop-shadow-sm">
            {quizSchedule.title}
          </h2>
          <p className="text-sm opacity-90">
            Technical Quiz Competition Round 2
          </p>
          <p className="text-sm opacity-80">
            📚 Total Questions: {quizSchedule.totalQuestions} ⏱️ Duration:{" "}
            {quizSchedule.durationMinutes} minutes
          </p>

          <div className="flex flex-col md:flex-row md:gap-4 justify-center md:justify-start mt-3">
            {registrationOpen && !isActive && (
              <button
                onClick={handleRegister}
                className="w-full md:w-auto px-4 py-2 bg-yellow-400 text-blue-900 font-bold shadow-lg hover:scale-105 hover:bg-yellow-500 transition-all duration-300 text-sm sm:text-base"
              >
                Register Now
              </button>
            )}
            {isActive && !ended && (
              <button
                onClick={handleAttemptQuiz}
                className="w-full md:w-auto px-4 py-2 bg-yellow-500 text-blue-900 font-bold shadow-lg hover:scale-105 hover:bg-yellow-600 transition-all duration-300 text-sm sm:text-base mt-2 md:mt-0"
              >
                🚀 Attempt Quiz
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Verification Modal */}
      {verifyModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="bg-gray-900 text-white p-6 w-11/12 max-w-md rounded-2xl shadow-2xl"
          >
            <h2 className="text-xl font-bold mb-4">Start Quiz</h2>
            <input
              type="text"
              placeholder="Full Name"
              className="w-full px-4 py-2 mb-3 rounded-lg border bg-gray-800 text-white"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full px-4 py-2 mb-3 rounded-lg border bg-gray-800 text-white"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="text"
              placeholder="Phone Number (10 digits)"
              className="w-full px-4 py-2 mb-4 rounded-lg border bg-gray-800 text-white"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
            />
            <button
              onClick={startQuiz}
              className="w-full bg-yellow-400 text-gray-900 py-2 font-semibold rounded-lg hover:bg-yellow-500 transition"
            >
              Start Quiz
            </button>
            {verificationResult && (
              <p
                className={`mt-4 font-semibold ${
                  verificationResult === "success"
                    ? "text-green-500"
                    : "text-red-500"
                }`}
              >
                {verificationMessage}
              </p>
            )}
            <button
              onClick={() => setVerifyModalOpen(false)}
              className="mt-4 text-gray-400 hover:text-gray-200 hover:underline"
            >
              Cancel
            </button>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default HindiDiwasQuizBanner;
