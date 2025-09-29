import React, { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { mockPapers } from "../../data/mockPaper";
import Swal from "sweetalert2";

const AttemptHindiQuiz = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const [quizData, setQuizData] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [skippedQuestions, setSkippedQuestions] = useState([]);
  const [timeLeft, setTimeLeft] = useState(0);
  const [currentUser, setCurrentUser] = useState(null);
  const [bgOffset, setBgOffset] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const startTimeRef = useRef(null);

  useEffect(() => {
    const storedQuiz = JSON.parse(sessionStorage.getItem("hindiQuiz"));

    if (!storedQuiz || !storedQuiz.startTime || !storedQuiz.duration) {
      alert("⚠️ Quiz is not accessible right now!");
      navigate("/", { replace: true });
      return;
    }

    const now = Date.now();
    const quizStart = Number(storedQuiz.startTime);
    const duration = Number(storedQuiz.duration) * 1000;
    const quizEnd = quizStart + duration;

    if (now < quizStart) {
      alert("⚠️ Quiz has not started yet!");
      navigate("/", { replace: true });
      return;
    }

    if (now > quizEnd) {
      alert("⚠️ Quiz has ended!");
      navigate("/", { replace: true });
      return;
    }

    const quiz = mockPapers.find(q => parseInt(q.courseId) === parseInt(courseId));
    if (!quiz) {
      alert("⚠️ Quiz not found!");
      navigate("/", { replace: true });
      return;
    }

    setQuizData(quiz);
    setCurrentUser(storedQuiz.user || { name: "Anonymous", email: "", phoneNumber: "" });

    if (!storedQuiz.actualStartTime) {
      startTimeRef.current = now;
      sessionStorage.setItem(
        "hindiQuiz",
        JSON.stringify({ ...storedQuiz, actualStartTime: now })
      );
    } else {
      startTimeRef.current = Number(storedQuiz.actualStartTime);
    }

    setTimeLeft(Math.floor((quizEnd - now) / 1000));

    const timer = setInterval(() => {
      const remaining = Math.floor((quizEnd - Date.now()) / 1000);
      if (remaining <= 0) {
        clearInterval(timer);
        setTimeLeft(0);
        handleSubmit(true);
      } else {
        setTimeLeft(remaining);
      }
    }, 1000);

    const bgTimer = setInterval(() => setBgOffset(prev => (prev + 1) % 360), 80);

    const handleBeforeUnload = e => {
      e.preventDefault();
      e.returnValue = "⚠️ Leaving will lose your quiz progress!";
    };
    window.addEventListener("beforeunload", handleBeforeUnload);

    const handlePopState = e => {
      e.preventDefault();
      Swal.fire({
        icon: "warning",
        title: "⚠️ Are you sure?",
        text: "Going back will end your quiz progress!",
        showCancelButton: true,
        confirmButtonText: "Leave",
        cancelButtonText: "Stay",
      }).then(result => {
        if (result.isConfirmed) navigate("/", { replace: true });
        else window.history.pushState(null, "", window.location.pathname);
      });
    };
    window.history.pushState(null, "", window.location.pathname);
    window.addEventListener("popstate", handlePopState);

    const handleVisibilityChange = () => {
      if (document.hidden) {
        Swal.fire({
          icon: "warning",
          title: "⚠️ Tab changed!",
          text: "You switched tabs. Quiz progress may be affected!",
          confirmButtonText: "Okay",
        });
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      clearInterval(timer);
      clearInterval(bgTimer);
      window.removeEventListener("beforeunload", handleBeforeUnload);
      window.removeEventListener("popstate", handlePopState);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [courseId, navigate]);

  const formatTime = secs => {
    if (isNaN(secs) || secs < 0) return "00:00:00";
    const hours = Math.floor(secs / 3600);
    const minutes = Math.floor((secs % 3600) / 60);
    const seconds = secs % 60;
    return `${hours.toString().padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  };

  const handleAnswerSelect = (qid, option) => {
    setSelectedAnswers(prev => ({ ...prev, [qid]: option }));
    setSkippedQuestions(prev => prev.filter(id => id !== qid));
  };

  const handleNext = () => {
    if (currentQuestionIndex < quizData.questions.length - 1)
      setCurrentQuestionIndex(prev => prev + 1);
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0)
      setCurrentQuestionIndex(prev => prev - 1);
  };

  const handleSkip = () => {
    const qid = quizData.questions[currentQuestionIndex].qid;
    setSkippedQuestions(prev => (prev.includes(qid) ? prev : [...prev, qid]));
    handleNext();
  };

  const handleJumpTo = index => setCurrentQuestionIndex(index);

  // Dynamically check if all questions are answered/skipped
  const allAnsweredOrSkipped = quizData
    ? quizData.questions.every(
        q => selectedAnswers[q.qid] || skippedQuestions.includes(q.qid)
      )
    : false;

  const handleSubmit = async (autoSubmit = false) => {
    if (isSubmitted || !quizData) return;
    setIsSubmitted(true);

    const now = Date.now();
    const timeTaken = Math.floor((now - startTimeRef.current) / 1000);

    let tempScore = 0;
    quizData.questions.forEach(q => {
      if (selectedAnswers[q.qid] === q.correctAnswer) tempScore += q.marks;
    });

    const reportData = {
      quizId: quizData.courseId,
      title: quizData.title,
      selectedAnswers: selectedAnswers || {},
      skippedQuestions: skippedQuestions || [],
      score: tempScore,
      timeTaken,
      user: {
        name: currentUser.name || "Anonymous",
        email: currentUser.email || "",
        phoneNumber: currentUser.phoneNumber || "",
      },
    };

    try {
      const response = await fetch(
        "https://kushalyouth.com/API/submit_hindi_quiz.php",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(reportData),
        }
      );
      const result = await response.json();

      if (result.status === "success") {
        Swal.fire({
          icon: "success",
          title: "✅ Quiz submitted successfully!",
          confirmButtonText: "View Report",
        }).then(() => {
          navigate(`/direct-hindireport/${quizData.courseId}`, {
            state: reportData,
          });
        });
      } else {
        Swal.fire("❌ Error", result.message, "error");
      }
    } catch (error) {
      console.error("Submission error:", error);
      Swal.fire("❌ Submission failed", "Please try again later.", "error");
    }
  };

  // const now = new Date();
  // const targetTime = new Date();
  // targetTime.setHours(11, 0, 0, 0);
  // const delay = targetTime - now;
  // setTimeout(() => {
  //   handleSubmit();
  // }, delay);

  if (!quizData)
    return (
      <p className="text-center mt-10 text-xl animate-pulse">Loading quiz...</p>
    );

  const question = quizData.questions[currentQuestionIndex];
  const timerColor =
    timeLeft > 60
      ? "text-green-500"
      : timeLeft > 30
      ? "text-yellow-400"
      : "text-red-500 animate-pulse";

  return (
    <div
      className="min-h-screen flex flex-col lg:flex-row relative font-sans"
      style={{
        background: `linear-gradient(${bgOffset}deg, #0f2027, #203a43, #2c5364)`,
        transition: "background 0.3s linear",
      }}
    >
      {/* Sidebar */}
      <aside className="lg:w-1/5 bg-white/10 backdrop-blur-xl m-3 lg:m-5 rounded-3xl shadow-xl p-4 flex flex-col">
        <h2 className="text-xl font-bold text-purple-200 text-center mb-2">
          {quizData.title}
        </h2>
        <p className="text-sm text-gray-200 text-center mb-4">
          {currentUser.name}
        </p>
        <div className="grid grid-cols-4 lg:grid-cols-3 gap-3 max-h-[350px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-purple-500">
          {quizData.questions.map((q, idx) => {
            const answered = selectedAnswers[q.qid];
            const skipped = skippedQuestions.includes(q.qid);
            const current = idx === currentQuestionIndex;
            return (
              <button
                key={idx}
                onClick={() => handleJumpTo(idx)}
                className={`px-3 py-2 text-sm font-semibold rounded-md flex items-center justify-center transition-all duration-300 ${
                  current
                    ? "bg-purple-500 text-white shadow-lg scale-105"
                    : answered
                    ? "bg-green-500 text-white"
                    : skipped
                    ? "bg-yellow-400 text-white"
                    : "bg-gray-300 text-gray-600"
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 lg:p-8 flex flex-col items-center w-full">
        <div className="flex flex-col lg:flex-row justify-between items-center w-full max-w-5xl mb-6 gap-3">
          <span className="text-white font-semibold text-lg">
            प्रश्न {currentQuestionIndex + 1} / {quizData.questions.length}
          </span>
          <span
            className={`font-bold text-lg md:text-xl ${timerColor} bg-white/20 px-6 py-2 rounded-xl shadow-lg`}
          >
            ⏱ {formatTime(timeLeft)}
          </span>
        </div>

        <div className="bg-white/10 backdrop-blur-2xl p-8 rounded-3xl shadow-2xl border border-purple-400 w-full max-w-5xl mb-6">
          <h3 className="text-xl md:text-2xl font-bold text-white mb-6 leading-relaxed">
            {question.question}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {question.options.map((opt, idx) => {
              const isSelected = selectedAnswers[question.qid] === opt;
              return (
                <button
                  key={idx}
                  onClick={() => handleAnswerSelect(question.qid, opt)}
                  className={`w-full px-6 py-5 rounded-2xl text-left font-medium text-white text-lg border ${
                    isSelected
                      ? "bg-purple-600 border-purple-800 scale-105 shadow-lg"
                      : "bg-white/20 hover:bg-purple-500/30 border-gray-300"
                  } transition-all duration-300`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-4 w-full max-w-5xl">
          <button
            onClick={handlePrev}
            disabled={currentQuestionIndex === 0}
            className={`px-6 py-3 rounded-xl font-semibold ${
              currentQuestionIndex === 0
                ? "bg-gray-400/50 cursor-not-allowed"
                : "bg-gray-700 text-white hover:bg-gray-800"
            }`}
          >
            Previous
          </button>
          <button
            onClick={handleSkip}
            className="px-6 py-3 rounded-xl bg-yellow-500 hover:bg-yellow-600 font-semibold"
          >
            Skip
          </button>
          {currentQuestionIndex < quizData.questions.length - 1 && (
            <button
              onClick={handleNext}
              className="px-6 py-3 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-semibold"
            >
              Next
            </button>
          )}
          <button
            onClick={() => handleSubmit(false)}
            disabled={!allAnsweredOrSkipped}
            className={`px-8 py-3 rounded-xl font-bold ${
              allAnsweredOrSkipped
                ? "bg-green-500 hover:bg-green-600 text-white"
                : "bg-gray-400 text-gray-700 cursor-not-allowed"
            }`}
          >
            Submit Quiz
          </button>
        </div>
      </main>
    </div>
  );
};

export default AttemptHindiQuiz;
