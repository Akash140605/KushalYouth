// src/pages/QuizQuestion.jsx
import React, { useState, useEffect } from "react";
import { mockPapers } from "../../data/mockPaper";
import { FaCheck } from "react-icons/fa";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import "animate.css";

const QuizQuestion = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [isVerified, setIsVerified] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const quizData = mockPapers.find((q) => q.courseId === Number(id));
  const quizQuestions = quizData ? quizData.questions : [];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [userAnswers, setUserAnswers] = useState([]);
  const [skippedQuestions, setSkippedQuestions] = useState([]);

  const QUIZ_DURATION = 1800; // 1 hour (in seconds)
  const [timeLeft, setTimeLeft] = useState(QUIZ_DURATION);

  // ✅ Verify user and check quiz attempt
  useEffect(() => {
    const verifyUser = async () => {
      try {
        const res = await axios.get(
          "https://kushal-backend-y.onrender.com/api/v1/user/verify",
          {
            withCredentials: true,
          }
        );

        if (res.data.success === true) {
          setIsVerified(true);

          // ✅ Check if quiz already attempted
          if (id) {
            try {
              const attemptRes = await axios.get(
                `https://kushal-backend-y.onrender.com/api/v1/quiz/check-attempt/${id}`,
                { withCredentials: true }
              );

              if (attemptRes.data.alreadyAttempted) {
                Swal.fire({
                  title: "⚠️ Quiz Already Attempted!",
                  text: "You cannot attempt this quiz again.",
                  icon: "warning",
                  confirmButtonText: "OK",
                  confirmButtonColor: "#2563eb", // blue shade
                  background: "#fefefe",
                  showClass: {
                    popup: "animate__animated animate__fadeInDown",
                  },
                  hideClass: {
                    popup: "animate__animated animate__fadeOutUp",
                  },
                }).then(() => {
                  navigate("/quizzes"); // ✅ OK pe redirect
                });
              }
            } catch (err) {
              console.error("❌ Error checking attempt:", err);
            }
          }
        } else {
          navigate("/login");
        }
      } catch (error) {
        console.error("Verification failed:", error);
        navigate("/login");
      } finally {
        setLoading(false);
      }
    };

    verifyUser();
  }, [navigate, id]);

  // 🚨 Save last unload time (refresh/close detection)
  useEffect(() => {
    const handleBeforeUnload = () => {
      localStorage.setItem("lastUnloadTime", Date.now());
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, []);

  // ✅ Timer setup with EndTime logic + Refresh vs Exit detection
  useEffect(() => {
    if (!quizData) return;

    const timerKey = `quizEndTime_${quizData.courseId}`;
    const lastUnload = localStorage.getItem("lastUnloadTime");
    const now = Date.now();

    let endTime = localStorage.getItem(timerKey);

    // 🕒 If last unload > 5s ago → treat as exit → reset timer
    if (lastUnload && now - Number(lastUnload) > 5000) {
      localStorage.removeItem(timerKey);
      endTime = null;
    }

    if (!endTime) {
      // fresh start
      endTime = now + QUIZ_DURATION * 1000;
      localStorage.setItem(timerKey, endTime);
    } else {
      endTime = Number(endTime);
    }

    const calculateTimeLeft = () => {
      const remaining = Math.floor((endTime - Date.now()) / 1000);
      return remaining > 0 ? remaining : 0;
    };

    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      const remaining = calculateTimeLeft();
      setTimeLeft(remaining);

      if (remaining <= 0) {
        clearInterval(timer);
        handleSubmit();
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [quizData?.courseId]);

  // 🚨 Reset quiz if user navigates away (Back/Forward/Route change)
  useEffect(() => {
    return () => {
      if (!isSubmitting && quizData) {
        const timerKey = `quizEndTime_${quizData.courseId}`;
        localStorage.removeItem(timerKey);
        setUserAnswers([]);
        setSkippedQuestions([]);
        setCurrentQuestion(0);
        setSelectedOption(null);
      }
    };
  }, [isSubmitting, quizData]);

  const formatTime = (secs) => {
    const minutes = String(Math.floor(secs / 60)).padStart(2, "0");
    const seconds = String(secs % 60).padStart(2, "0");
    return `${minutes}:${seconds}`;
  };

  const handleSelect = (option) => setSelectedOption(option);

  const question = quizQuestions[currentQuestion];

  const handleNext = () => {
    const updatedAnswers = [
      ...userAnswers.filter((a) => a.qid !== question.qid),
      { qid: question.qid, selected: selectedOption },
    ];
    setUserAnswers(updatedAnswers);

    setSkippedQuestions((prev) => prev.filter((id) => id !== question.qid));

    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
    } else {
      handleSubmit();
    }
  };

  const handleSkip = () => {
    if (!skippedQuestions.includes(question.qid)) {
      setSkippedQuestions([...skippedQuestions, question.qid]);
    }
    setCurrentQuestion((prev) => Math.min(prev + 1, quizQuestions.length - 1));
    setSelectedOption(null);
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      const prevAnswer = userAnswers.find(
        (a) => a.qid === quizQuestions[currentQuestion - 1].qid
      );
      setSelectedOption(prevAnswer ? prevAnswer.selected : null);
    }
  };

  const handleJumpTo = (index) => {
    setCurrentQuestion(index);
    const prevAnswer = userAnswers.find(
      (a) => a.qid === quizQuestions[index].qid
    );
    setSelectedOption(prevAnswer ? prevAnswer.selected : null);
  };

  // ✅ Final Submit
  const handleSubmit = async () => {
    if (isSubmitting || !quizData) return;
    setIsSubmitting(true);

    const timerKey = `quizEndTime_${quizData.courseId}`;
    const endTime = localStorage.getItem(timerKey);
    localStorage.removeItem(timerKey);

    try {
      let score = 0;
      quizQuestions.forEach((q) => {
        const ans = userAnswers.find((a) => a.qid === q.qid);
        if (ans && ans.selected === q.correctAnswer) score++;
      });

      let timeTaken = 0;
      if (endTime) {
        const remaining = Math.floor((Number(endTime) - Date.now()) / 1000);
        timeTaken = QUIZ_DURATION - Math.max(remaining, 0);
      }

      const payload = {
        quizId: quizData.courseId,
        quizTitle: quizData.title,
        score,
        timeTaken,
      };

      await axios.post(
        `https://kushal-backend-y.onrender.com/api/v1/quiz/submit`,
        payload,
        { withCredentials: true }
      );

      // 🔄 Redirect to report instead of result
      navigate(`/report/${quizData.courseId}`);
    } catch (error) {
      console.error("❌ Error submitting quiz:", error);
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-xl font-bold text-blue-600">
        Verifying user...
      </div>
    );
  }

  if (isSubmitting) {
    return (
      <div className="flex justify-center items-center h-screen text-xl font-bold text-green-600">
        Submitting your quiz, please wait...
      </div>
    );
  }

  if (!quizData) {
    return (
      <div className="flex justify-center items-center h-screen text-xl font-bold text-red-600">
        Quiz not found ❌
      </div>
    );
  }

  if (!isVerified) return null;

  return (
    <div className="flex flex-col items-center p-4 bg-gradient-to-r from-purple-100 via-pink-100 to-blue-100 min-h-screen">
      {/* 🚨 Warning Banner */}
      <div className="w-full max-w-6xl mb-4">
        <div className="bg-red-600 text-white text-center py-2 px-4 rounded-lg font-semibold shadow">
          ⚠️ Please do not close this page while attempting the quiz. Closing
          will reset your quiz.
        </div>
      </div>

      {/* Header */}
      <h1 className="text-2xl md:text-3xl font-bold text-[#0f2c3f] mb-6 border-b-4 border-[#0f2c3f] pb-2 text-center">
        {quizData.title}
      </h1>

      <div className="flex flex-col-reverse md:flex-row gap-6 w-full max-w-6xl">
        {/* Left Panel */}
        <div className="bg-white p-6 rounded-xl shadow flex-1 border border-gray-200">
          {/* Question Header */}
          <div className="flex justify-between items-center border-b pb-2 mb-4">
            <div className="flex items-center gap-2 font-semibold text-gray-700">
              <span className="bg-blue-100 text-blue-800 rounded-full w-8 h-8 flex items-center justify-center">
                {currentQuestion + 1}
              </span>
              Question
            </div>
            <div
              className={`font-bold text-lg ${
                timeLeft <= 30 ? "text-red-600" : "text-green-600"
              }`}
            >
              {formatTime(timeLeft)}
            </div>
          </div>

          {/* Question Text */}
          <h2 className="mb-6 text-gray-900 font-medium text-lg">
            {question.question}
          </h2>

          {/* Options */}
          <div className="flex flex-col gap-3">
            {question.options.map((opt, idx) => (
              <label
                key={idx}
                className={`p-3 border rounded-lg cursor-pointer transition ${
                  selectedOption === opt
                    ? "bg-blue-100 border-blue-500"
                    : "bg-gray-50 hover:bg-gray-100"
                }`}
              >
                <input
                  type="radio"
                  name={`q-${question.qid}`}
                  value={opt}
                  className="mr-2"
                  checked={selectedOption === opt}
                  onChange={() => handleSelect(opt)}
                />
                {opt}
              </label>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex justify-between mt-8 flex-wrap gap-2">
            <button
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className={`px-5 py-2 rounded-lg font-medium transition ${
                currentQuestion === 0
                  ? "bg-gray-300 cursor-not-allowed"
                  : "bg-purple-600 hover:bg-purple-700 text-white"
              }`}
            >
              Previous
            </button>

            <div className="flex gap-3">
              <button
                onClick={handleSkip}
                className="bg-gray-600 text-white px-5 py-2 rounded-lg hover:bg-gray-700 transition"
              >
                Mark For Review
              </button>
              <button
                onClick={handleNext}
                disabled={!selectedOption}
                className={`px-5 py-2 rounded-lg font-medium transition ${
                  !selectedOption
                    ? "bg-gray-300 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700 text-white"
                }`}
              >
                {currentQuestion === quizQuestions.length - 1
                  ? "Submit"
                  : "Next"}
              </button>
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="bg-white p-4 rounded-xl shadow md:w-1/4 border border-gray-200">
          <div className="mb-4 font-semibold text-gray-700 text-center md:text-left">
            Total Questions: {quizQuestions.length}
          </div>
          <div className="grid grid-cols-5 md:grid-cols-3 gap-2">
            {quizQuestions.map((q, i) => {
              const isSkipped = skippedQuestions.includes(q.qid);
              const isCurrent = i === currentQuestion;
              const isAnswered = userAnswers.some((a) => a.qid === q.qid);
              return (
                <button
                  key={i}
                  onClick={() => handleJumpTo(i)}
                  className={`relative w-10 h-10 flex items-center justify-center rounded-md font-medium 
                    ${
                      isCurrent
                        ? "bg-blue-600 text-white shadow"
                        : isAnswered
                        ? "bg-green-300 text-gray-800"
                        : isSkipped
                        ? "bg-yellow-400 text-black"
                        : "bg-gray-200"
                    }`}
                >
                  {i + 1}
                  {isAnswered && (
                    <FaCheck className="absolute -top-1 -right-1 text-blue-700 text-xs bg-white rounded-full" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Legend */}
          <div className="mt-6 text-sm text-gray-600 space-y-2">
            <div>
              <span className="inline-block w-3 h-3 bg-blue-600 mr-1"></span>{" "}
              Current
            </div>
            <div>
              <span className="inline-block w-3 h-3 bg-green-300 mr-1"></span>{" "}
              Answered
            </div>
            <div>
              <span className="inline-block w-3 h-3 bg-yellow-400 mr-1"></span>{" "}
              Marked For Review
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizQuestion;
