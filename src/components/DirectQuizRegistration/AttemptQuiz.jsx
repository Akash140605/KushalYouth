import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { mockPapers } from "../../data/mockPaper";

const AttemptQuiz = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const [quizData, setQuizData] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [skippedQuestions, setSkippedQuestions] = useState([]);
  const [startTime, setStartTime] = useState(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [currentUser, setCurrentUser] = useState(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);

  useEffect(() => {
    const storedQuiz = JSON.parse(sessionStorage.getItem("engineeringDayQuiz"));
    if (!storedQuiz) {
      alert("Quiz is not accessible right now!");
      navigate("/");
      return;
    }

    const now = new Date().getTime();
    if (now < storedQuiz.startTime || now > storedQuiz.endTime) {
      alert("Quiz is not accessible right now!");
      navigate("/");
      return;
    }

    const quiz = mockPapers.find((q) => q.courseId === parseInt(courseId));
    if (!quiz) {
      alert("Quiz not found!");
      navigate("/");
      return;
    }

    setQuizData(quiz);
    setCurrentUser(storedQuiz.user || null);
    setStartTime(Date.now());
    setTimeLeft(Math.floor((storedQuiz.endTime - now) / 1000));

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courseId, navigate]);

  // useEffect(() => {
  //   const now = new Date();
  //   const targetTime = new Date();
  //   targetTime.setHours(10, 20, 0, 0);
  //   const delay = targetTime - now;

  //   if (delay > 0) {
  //     const timeoutId = setTimeout(() => {
  //       handleSubmit();
  //     }, delay);

  //     return () => clearTimeout(timeoutId);
  //   } else {
  //     handleSubmit();
  //   }
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, []);

  const formatTime = (secs) => {
    const minutes = String(Math.floor(secs / 60)).padStart(2, "0");
    const seconds = String(secs % 60).padStart(2, "0");
    return `${minutes}:${seconds}`;
  };

  const handleAnswerSelect = (qid, option) => {
    setSelectedAnswers({ ...selectedAnswers, [qid]: option });
    setSkippedQuestions(skippedQuestions.filter((id) => id !== qid));
  };

  const handleNext = () => {
    if (currentQuestionIndex < quizData.questions.length - 1)
      setCurrentQuestionIndex(currentQuestionIndex + 1);
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0)
      setCurrentQuestionIndex(currentQuestionIndex - 1);
  };

  const handleSkip = () => {
    const qid = quizData.questions[currentQuestionIndex].qid;
    if (!skippedQuestions.includes(qid))
      setSkippedQuestions([...skippedQuestions, qid]);
    handleNext();
  };

  const handleJumpTo = (index) => setCurrentQuestionIndex(index);

  const handleSubmit = async () => {
    if (hasSubmitted) return;
    setHasSubmitted(true);

    if (!quizData) return;

    let tempScore = 0;
    quizData.questions.forEach((q) => {
      if (selectedAnswers[q.qid] === q.correctAnswer) tempScore += q.marks;
    });

    const totalTime = startTime
      ? Math.floor((Date.now() - startTime) / 1000)
      : 0;

    const reportData = {
      quizId: quizData.courseId,
      title: quizData.title,
      totalMarks: quizData.totalMarks,
      questions: quizData.questions,
      selectedAnswers,
      skippedQuestions,
      score: tempScore,
      timeTaken: totalTime,
      user: currentUser,
    };

    try {
      const response = await fetch(
        "https://kushalyouth.com/API/submit_quiz.php",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(reportData),
        }
      );

      const result = await response.json();

      if (result.status === "success") {
        navigate(`/direct-report/${quizData.courseId}`, {
          state: reportData,
        });
      } else {
        alert("❌ Failed to save quiz: " + result.message);
      }
    } catch (error) {
      console.error("Error submitting quiz:", error);
      alert("❌ Something went wrong while saving quiz!");
    }
  };

  // const now = new Date();
  // const targetTime = new Date();
  // targetTime.setHours(12, 5, 0, 0);
  // const delay = targetTime - now;
  // setTimeout(() => {
  //   handleSubmit();
  // }, delay);

  if (!quizData)
    return (
      <p className="text-center mt-10 text-xl animate-pulse">Loading quiz...</p>
    );

  const question = quizData.questions[currentQuestionIndex];
  const isAnsweredOrSkipped =
    selectedAnswers[question.qid] || skippedQuestions.includes(question.qid);
  const timerColor =
    timeLeft > 60
      ? "text-green-600"
      : timeLeft > 30
      ? "text-yellow-600"
      : "text-red-600 animate-pulse";

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 relative overflow-hidden">
      {/* Sidebar */}
      <div className="w-full lg:w-1/4 bg-white/90 backdrop-blur-md p-4 md:p-6 shadow-xl sticky top-0 h-auto lg:h-screen z-10 rounded-r-3xl">
        <h2 className="font-extrabold text-xl md:text-2xl mb-4 md:mb-6 text-purple-700 animate-pulse">
          {quizData.title}
        </h2>

        <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 md:gap-3 mb-4">
          {quizData.questions.map((q, idx) => {
            const answered = selectedAnswers[q.qid];
            const skipped = skippedQuestions.includes(q.qid);
            const current = idx === currentQuestionIndex;
            return (
              <button
                key={idx}
                onClick={() => handleJumpTo(idx)}
                className={`w-10 h-10 md:w-12 md:h-12 rounded-lg font-semibold flex items-center justify-center transition-all duration-300 ${
                  current
                    ? "bg-purple-500 text-white shadow-2xl scale-110"
                    : answered
                    ? "bg-green-400 hover:bg-green-500"
                    : skipped
                    ? "bg-yellow-400 hover:bg-yellow-500"
                    : "bg-gray-200 hover:bg-gray-300"
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>

        <div className="text-xs sm:text-sm mt-4 space-y-1">
          <div className="flex items-center gap-2">
            <span className="inline-block w-3 h-3 bg-green-400 rounded-full"></span>{" "}
            Answered
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-block w-3 h-3 bg-yellow-400 rounded-full"></span>{" "}
            Skipped
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="w-full lg:w-3/4 p-4 md:p-8 flex flex-col justify-between relative z-10">
        <div>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
            <span className="font-semibold text-lg">
              Question {currentQuestionIndex + 1} of {quizData.questions.length}
            </span>
            <span className={`font-bold text-xl ${timerColor}`}>
              ⏱ {formatTime(timeLeft)}
            </span>
          </div>

          <h3 className="text-xl md:text-2xl font-bold mb-6 text-gray-800">
            {question.question}
          </h3>

          <div className="flex flex-col gap-3">
            {question.options.map((opt, idx) => {
              const isSelected = selectedAnswers[question.qid] === opt;
              return (
                <button
                  key={idx}
                  onClick={() => handleAnswerSelect(question.qid, opt)}
                  className={`px-4 md:px-6 py-2 md:py-3 border rounded-xl text-left text-base md:text-lg font-medium transform transition-all duration-300 ${
                    isSelected
                      ? "bg-purple-500 text-white scale-105 shadow-lg animate-pulse"
                      : "bg-white hover:bg-purple-100"
                  } hover:scale-105`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex justify-between mt-6 flex-wrap gap-3">
          <button
            onClick={handlePrev}
            disabled={currentQuestionIndex === 0}
            className={`px-4 md:px-6 py-2 rounded-xl font-semibold transition-all duration-300 ${
              currentQuestionIndex === 0
                ? "bg-gray-300 cursor-not-allowed"
                : "bg-gray-700 text-white hover:bg-gray-800"
            }`}
          >
            Previous
          </button>

          <div className="flex gap-3 flex-wrap">
            <button
              onClick={handleSkip}
              className="px-4 md:px-6 py-2 rounded-xl bg-yellow-400 hover:bg-yellow-500 font-semibold transition-transform transform hover:scale-105"
            >
              Skip
            </button>

            {currentQuestionIndex === quizData.questions.length - 1 ? (
              <button
                onClick={handleSubmit}
                className="px-4 md:px-6 py-2 rounded-xl text-white font-bold bg-green-500 hover:bg-green-600 transition-transform transform hover:scale-105"
              >
                Submit Quiz
              </button>
            ) : (
              <button
                onClick={handleNext}
                disabled={!isAnsweredOrSkipped}
                className={`px-4 md:px-6 py-2 rounded-xl text-white font-bold transition-transform transform hover:scale-105 ${
                  !isAnsweredOrSkipped
                    ? "bg-blue-300 cursor-not-allowed"
                    : "bg-blue-500 hover:bg-blue-600"
                }`}
              >
                Next
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttemptQuiz;
