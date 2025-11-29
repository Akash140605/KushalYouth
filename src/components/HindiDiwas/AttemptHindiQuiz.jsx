// src/pages/AttemptHindiQuiz.jsx
import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
} from "react";
import { useParams, useNavigate } from "react-router-dom";
import { mockPapers } from "../../data/mockPaper";
import Swal from "sweetalert2";

const API_SUBMIT_URL = "https://kushalyouth.com/API/submit_hindi_quiz.php";

const AttemptHindiQuiz = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();

  // UI state
  const [quizData, setQuizData] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [skippedQuestions, setSkippedQuestions] = useState([]);
  const [timeLeft, setTimeLeft] = useState(0);
  const [currentUser, setCurrentUser] = useState(null);
  const [bgOffset, setBgOffset] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Refs
  const selectedAnswersRef = useRef({});
  const skippedQuestionsRef = useRef([]);
  const isSubmittedRef = useRef(false);
  const submissionLockRef = useRef(false);
  const timerRef = useRef(null);
  const bgTimerRef = useRef(null);
  const startTimeRef = useRef(null);
  const quizEndRef = useRef(null);
  const quizDataRef = useRef(null);

  useEffect(() => {
    selectedAnswersRef.current = selectedAnswers;
  }, [selectedAnswers]);
  useEffect(() => {
    skippedQuestionsRef.current = skippedQuestions;
  }, [skippedQuestions]);
  useEffect(() => {
    isSubmittedRef.current = isSubmitted;
  }, [isSubmitted]);
  useEffect(() => {
    quizDataRef.current = quizData;
  }, [quizData]);

  // ✅ Detect mobile for background optimization
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const safeParse = (str) => {
    try {
      return JSON.parse(str);
    } catch {
      return null;
    }
  };

  // init quiz
  useEffect(() => {
    // ✅ CHANGE 1: localStorage se report check karo
    const existingReportRaw = localStorage.getItem(
      `hindi_quiz_report_${courseId}`
    );
    const existingReport = safeParse(existingReportRaw);
    if (existingReport) {
      Swal.fire({
        icon: "info",
        title: "Quiz already submitted",
        text: "Showing your saved report.",
      }).then(() =>
        navigate(`/direct-hindireport/${courseId}`, {
          state: existingReport,
          replace: true,
        })
      );
      return;
    }

    // ✅ CHANGE 2: localStorage se hindiQuiz config load karo
    const storedQuiz = safeParse(localStorage.getItem("hindiQuiz"));
    if (!storedQuiz || !storedQuiz.startTime || !storedQuiz.duration) {
      Swal.fire({
        icon: "error",
        title: "Quiz not accessible",
        text: "Invalid quiz setup.",
      }).then(() => navigate("/", { replace: true }));
      return;
    }

    const now = Date.now();
    const quizStart = Number(storedQuiz.startTime);
    const durationMs = Number(storedQuiz.duration) * 1000;
    const quizEnd = quizStart + durationMs;
    quizEndRef.current = quizEnd;

    if (now < quizStart) {
      Swal.fire({
        icon: "warning",
        title: "Quiz hasn't started yet",
        text: "Please come back later.",
      }).then(() => navigate("/", { replace: true }));
      return;
    }
    if (now > quizEnd) {
      Swal.fire({
        icon: "info",
        title: "Quiz ended",
        text: "This quiz has already finished.",
      }).then(() => navigate("/", { replace: true }));
      return;
    }

    const quiz = mockPapers.find(
      (q) => parseInt(q.courseId) === parseInt(courseId)
    );
    if (!quiz) {
      Swal.fire({ icon: "error", title: "Quiz not found" }).then(() =>
        navigate("/", { replace: true })
      );
      return;
    }

    setQuizData(quiz);

    const storedUser = storedQuiz.user || {};
    setCurrentUser({
      name: storedUser.name || "Anonymous",
      email: storedUser.email || "",
      phoneNumber: storedUser.phoneNumber || "",
    });

    // actualStartTime from session, with fallback
    const fallbackStart = now;
    const actualStart =
      storedQuiz.actualStartTime && !Number.isNaN(storedQuiz.actualStartTime)
        ? Number(storedQuiz.actualStartTime)
        : fallbackStart;

    startTimeRef.current = actualStart;

    // ✅ CHANGE 3: localStorage me actualStartTime save karo
    if (!storedQuiz.actualStartTime) {
      localStorage.setItem(
        "hindiQuiz",
        JSON.stringify({ ...storedQuiz, actualStartTime: actualStart })
      );
    }

    setTimeLeft(Math.max(0, Math.floor((quizEnd - now) / 1000)));

    // countdown
    timerRef.current = setInterval(() => {
      const remaining = Math.max(
        0,
        Math.floor((quizEndRef.current - Date.now()) / 1000)
      );
      setTimeLeft(remaining);

      if (remaining <= 0) {
        clearInterval(timerRef.current);
        timerRef.current = null;

        // auto mark unattempted as skipped
        if (quizDataRef.current) {
          const allQIDs = quizDataRef.current.questions.map((q) => q.qid);
          const unattempted = allQIDs.filter(
            (qid) =>
              !selectedAnswersRef.current[qid] &&
              !skippedQuestionsRef.current.includes(qid)
          );
          if (unattempted.length) {
            setSkippedQuestions((prev) => {
              const merged = Array.from(new Set([...prev, ...unattempted]));
              skippedQuestionsRef.current = merged;
              return merged;
            });
          }
        }

        // Auto-submit
        if (quizDataRef.current && !isSubmittedRef.current) {
          handleSubmit(true).catch((err) =>
            console.error("Auto-submit error:", err)
          );
        }
      }
    }, 1000);

    // ✅ Background animation - only on desktop
    if (!isMobile) {
      bgTimerRef.current = setInterval(() => {
        setBgOffset((prev) => (prev + 1) % 360);
      }, 80);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (bgTimerRef.current) clearInterval(bgTimerRef.current);
    };
  }, [courseId, navigate, isMobile]);

  // 🔒 Back button, tab change, close/refresh guard
  useEffect(() => {
    window.history.pushState(null, "", window.location.href);

    const handlePopState = () => {
      window.history.pushState(null, "", window.location.href);
      if (!isSubmittedRef.current) {
        Swal.fire({
          icon: "warning",
          title: "You cannot go back during the quiz",
          text: "Please complete and submit your quiz first.",
        });
      }
    };

    const handleBeforeUnload = (e) => {
      if (isSubmittedRef.current) return;
      e.preventDefault();
      e.returnValue = "";
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible" && !isSubmittedRef.current) {
        Swal.fire({
          icon: "warning",
          title: "Please stay on the quiz page",
          text: "Do not switch tabs until you submit your quiz.",
        });
      }
    };

    window.addEventListener("popstate", handlePopState);
    window.addEventListener("beforeunload", handleBeforeUnload);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.removeEventListener("popstate", handlePopState);
      window.removeEventListener("beforeunload", handleBeforeUnload);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  // format time
  const formatTime = useCallback((secs) => {
    if (isNaN(secs) || secs < 0) return "00:00:00";
    const h = String(Math.floor(secs / 3600)).padStart(2, "0");
    const m = String(Math.floor((secs % 3600) / 60)).padStart(2, "0");
    const s = String(secs % 60).padStart(2, "0");
    return `${h}:${m}:${s}`;
  }, []);

  const timerClass = useMemo(() => {
    if (timeLeft > 60)
      return "text-emerald-400 bg-emerald-500/10 border-emerald-400/50";
    if (timeLeft > 30)
      return "text-amber-300 bg-amber-500/10 border-amber-400/50";
    return "text-rose-300 bg-rose-500/10 border-rose-400/60 animate-pulse";
  }, [timeLeft]);

  const currentAnsweredOrSkipped = useMemo(() => {
    if (!quizData) return false;
    const qid = quizData.questions[currentQuestionIndex].qid;
    return selectedAnswers[qid] || skippedQuestions.includes(qid);
  }, [currentQuestionIndex, quizData, selectedAnswers, skippedQuestions]);

  const allAnsweredOrSkipped = useMemo(() => {
    if (!quizData) return false;
    return quizData.questions.every(
      (q) => selectedAnswers[q.qid] || skippedQuestions.includes(q.qid)
    );
  }, [quizData, selectedAnswers, skippedQuestions]);

  // navigation
  const handleNext = () =>
    quizData &&
    setCurrentQuestionIndex((i) =>
      Math.min(i + 1, quizData.questions.length - 1)
    );
  const handlePrev = () => setCurrentQuestionIndex((i) => Math.max(i - 1, 0));
  const handleJumpTo = (index) => setCurrentQuestionIndex(index);

  // answer
  const handleAnswerSelect = (qid, opt) => {
    if (isSubmittedRef.current || Date.now() > quizEndRef.current) return;
    setSelectedAnswers((prev) => ({ ...prev, [qid]: opt }));
    setSkippedQuestions((prev) => prev.filter((id) => id !== qid));
  };

  // skip
  const handleSkip = () => {
    if (!quizData) return;
    const qid = quizData.questions[currentQuestionIndex].qid;
    if (!skippedQuestions.includes(qid)) {
      setSkippedQuestions((prev) => [...prev, qid]);
    }
    if (currentQuestionIndex < quizData.questions.length - 1) handleNext();
  };

  // submit to server with retry
  const submitToServer = async (report) => {
    let attempt = 0,
      err;
    while (attempt < 3) {
      try {
        const res = await fetch(API_SUBMIT_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(report),
        });
        return await res.json();
      } catch (e) {
        err = e;
        attempt++;
        await new Promise((r) => setTimeout(r, 500 * Math.pow(2, attempt)));
      }
    }
    throw err;
  };

  // main submit
  const handleSubmit = useCallback(
    async (autoSubmit = false) => {
      if (submissionLockRef.current || isSubmittedRef.current) return;

      submissionLockRef.current = true;
      setSubmitting(true);

      try {
        setIsSubmitted(true);
        isSubmittedRef.current = true;

        const quiz = quizDataRef.current;
        if (!quiz) throw new Error("Quiz not loaded yet");

        const now = Date.now();
        const start = startTimeRef.current || now;
        const timeTaken = Math.max(0, Math.floor((now - Number(start)) / 1000));

        let score = 0;
        quiz.questions.forEach((q) => {
          if (selectedAnswersRef.current[q.qid] === q.correctAnswer)
            score += q.marks || 0;
        });

        // ✅ CHANGE 4: localStorage se user load karo
        const storedQuiz = safeParse(localStorage.getItem("hindiQuiz")) || {};
        const userToSubmit = {
          name: storedQuiz.user?.name || currentUser?.name || "Anonymous",
          email: storedQuiz.user?.email || currentUser?.email || "",
          phoneNumber:
            storedQuiz.user?.phoneNumber || currentUser?.phoneNumber || "",
        };

        const reportData = {
          quizId: quiz.courseId,
          title: quiz.title,
          totalQuestions: quiz.questions.length,
          totalMarks:
            quiz.totalMarks ||
            quiz.questions.reduce((a, q) => a + (q.marks || 0), 0),
          selectedAnswers: selectedAnswersRef.current,
          skippedQuestions: skippedQuestionsRef.current,
          score,
          timeTaken,
          autoSubmitted: !!autoSubmit,
          user: userToSubmit,
        };

        // ✅ CHANGE 5: localStorage me report save karo
        localStorage.setItem(
          `hindi_quiz_report_${quiz.courseId}`,
          JSON.stringify(reportData)
        );
        // ✅ CHANGE 6: localStorage se hindiQuiz remove karo
        localStorage.removeItem("hindiQuiz");

        let result;
        try {
          result = await submitToServer(reportData);
        } catch (e) {
          result = null;
        }

        if (result?.status === "success") {
          Swal.fire({
            icon: "success",
            title: "Quiz submitted successfully!",
          }).then(() =>
            navigate(`/direct-hindireport/${quiz.courseId}`, {
              state: reportData,
              replace: true,
            })
          );
        } else {
          Swal.fire({
            icon: "warning",
            title: "Submission failed",
            text: "Your result has been saved locally. You can still view the report.",
          }).then(() =>
            navigate(`/direct-hindireport/${quiz.courseId}`, {
              state: reportData,
              replace: true,
            })
          );
        }
      } catch (err) {
        console.error("Submit error:", err);
        Swal.fire("Error", "Something went wrong while submitting.", "error");
      } finally {
        setSubmitting(false);
        submissionLockRef.current = false;
      }
    },
    [currentUser, navigate]
  );

  // manual submit wrapper
  const handleManualSubmit = async () => {
    if (!quizData) return;

    const unattempted = quizData.questions.filter(
      (q) => !selectedAnswers[q.qid] && !skippedQuestions.includes(q.qid)
    );

    if (unattempted.length > 0) {
      Swal.fire({
        icon: "warning",
        title: "Some questions are pending",
        text: "Please attempt or skip every question before submitting.",
      });
      return;
    }

    const confirm = await Swal.fire({
      title: "Are you sure you want to submit?",
      text: "Once submitted, you cannot change your answers.",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, Submit ✅",
      cancelButtonText: "Cancel ❌",
    });

    if (confirm.isConfirmed) {
      handleSubmit(false);
    }
  };

  const interactionDisabled = isSubmitted || Date.now() > quizEndRef.current;

  if (!quizData)
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
        <p className="text-center mt-10 text-xl animate-pulse">
          Loading quiz...
        </p>
      </div>
    );

  const question = quizData.questions[currentQuestionIndex];

  return (
    <div
      className="min-h-screen flex flex-col lg:flex-row relative font-sans text-white overflow-x-hidden"
      style={{
        background: isMobile
          ? "#020617"
          : `radial-gradient(circle at top, rgba(45,212,191,0.15), transparent 55%), radial-gradient(circle at bottom, rgba(59,130,246,0.2), transparent 55%), linear-gradient(${bgOffset}deg, #020617, #020617 40%, #020617)`,
        transition: isMobile ? "none" : "background 0.3s linear",
      }}
    >
      {/* Sidebar */}
      <aside className="lg:w-72  w-full lg:h-[calc(100vh-2rem)] bg-slate-950/90 backdrop-blur-xl m-0 lg:m-4 rounded-2xl lg:rounded-3xl shadow-2xl border border-slate-800 flex flex-col">
        <div className="px-3 lg:px-4 pt-3 lg:pt-4 pb-2 lg:pb-3 border-b border-slate-800">
          <h2 className="text-base lg:text-lg font-bold text-emerald-300 line-clamp-2">
            {quizData.title}
          </h2>
          <p className="text-[10px] lg:text-xs text-slate-300 mt-1">
            Participant:{" "}
            <span className="font-semibold text-slate-100">
              {currentUser?.name || "Anonymous"}
            </span>
          </p>
        </div>

        <div className="px-3 lg:px-4 pt-2 lg:pt-3 pb-1 lg:pb-2 flex items-center justify-between text-[10px] lg:text-xs">
          <span className="text-slate-300">
            Total:{" "}
            <span className="font-semibold text-slate-100">
              {quizData.questions.length}
            </span>
          </span>
          <span className="text-slate-300">
            Attempted:{" "}
            <span className="font-semibold text-emerald-300">
              {
                Object.keys(selectedAnswers).filter(
                  (qid) => selectedAnswers[qid]
                ).length
              }
            </span>
          </span>
        </div>

        <div className="px-4  lg:px-3 pb-2 lg:pb-3 flex-1 overflow-y-auto custom-scrollbar">
          <div className="grid grid-cols-6 sm:grid-cols-8 lg:grid-cols-4 gap-1.5 lg:gap-2">
            {quizData.questions.map((q, idx) => {
              const answered = !!selectedAnswers[q.qid];
              const skipped = skippedQuestions.includes(q.qid);
              const current = idx === currentQuestionIndex;
              return (
                <button
                  key={q.qid}
                  onClick={() => !interactionDisabled && handleJumpTo(idx)}
                  className={`text-[10px] lg:text-xs font-semibold rounded-lg lg:rounded-xl py-1 lg:py-1.5 ${
                    current
                      ? "bg-emerald-500 text-slate-950 border border-emerald-300"
                      : answered
                      ? "bg-emerald-500/20 text-emerald-200 border border-emerald-400/40"
                      : skipped
                      ? "bg-amber-400/20 text-amber-200 border border-amber-400/50"
                      : "bg-slate-800 text-slate-300 border border-slate-700"
                  } ${
                    interactionDisabled
                      ? "cursor-default opacity-60"
                      : "hover:bg-slate-700/80 active:scale-95"
                  } transition-transform`}
                  disabled={interactionDisabled}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>

        <div className="px-3 lg:px-4 py-2 lg:py-3 border-t border-slate-800 text-[9px] lg:text-[11px] text-slate-300 flex flex-wrap gap-1.5 lg:gap-2">
          <span className="inline-flex items-center gap-1">
            <span className="w-2.5 h-2.5 lg:w-3 lg:h-3 rounded-sm bg-emerald-500" />{" "}
            Answered
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2.5 h-2.5 lg:w-3 lg:h-3 rounded-sm bg-amber-400" />{" "}
            Skipped
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2.5 h-2.5 lg:w-3 lg:h-3 rounded-sm bg-slate-700" />{" "}
            Not visited
          </span>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 p-2 lg:p-6 flex flex-col items-center w-full">
        <div className="w-full max-w-5xl mb-3 lg:mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 lg:gap-3">
          <div>
            <p className="text-[9px] lg:text-xs uppercase tracking-[0.2em] lg:tracking-[0.25em] text-emerald-300">
              Online quiz
            </p>
            <span className="text-xs lg:text-base text-slate-200">
              Question{" "}
              <span className="font-semibold text-emerald-300">
                {currentQuestionIndex + 1}
              </span>{" "}
              / {quizData.questions.length}
            </span>
          </div>
          <div
            className={`inline-flex items-center gap-2 px-3 lg:px-4 py-1.5 lg:py-2 rounded-xl lg:rounded-2xl border text-xs lg:text-sm font-semibold ${timerClass}`}
          >
            <span>⏱ Time left</span>
            <span className="font-mono text-sm lg:text-base">
              {formatTime(timeLeft)}
            </span>
          </div>
        </div>

        <div className="bg-slate-950/90 backdrop-blur-xl p-4 lg:p-7 rounded-2xl lg:rounded-3xl shadow-[0_0_40px_rgba(16,185,129,0.25)] lg:shadow-[0_0_60px_rgba(16,185,129,0.35)] border border-slate-800 w-full max-w-5xl mb-4 lg:mb-5">
          <h3 className="text-base lg:text-2xl font-semibold text-slate-50 mb-4 lg:mb-5 leading-snug">
            {question?.question}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 lg:gap-4">
            {question?.options?.map((opt, idx) => {
              const isSelected = selectedAnswers[question.qid] === opt;
              return (
                <button
                  key={idx}
                  onClick={() => handleAnswerSelect(question.qid, opt)}
                  disabled={interactionDisabled}
                  className={`px-3 lg:px-4 py-3 lg:py-4 rounded-xl lg:rounded-2xl text-left font-medium text-sm lg:text-base border transition ${
                    isSelected
                      ? "bg-emerald-500 text-slate-950 border-emerald-300 shadow-lg"
                      : "bg-slate-900/80 text-slate-100 border-slate-700 hover:border-emerald-400/50 hover:bg-slate-900"
                  } ${
                    interactionDisabled
                      ? "opacity-60 cursor-default"
                      : "cursor-pointer active:scale-98"
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-2 lg:gap-3 w-full max-w-5xl mb-3 lg:mb-4">
          <button
            onClick={handlePrev}
            disabled={currentQuestionIndex === 0 || interactionDisabled}
            className="px-4 lg:px-5 py-2 lg:py-2.5 rounded-lg lg:rounded-xl bg-slate-800 text-slate-100 text-xs lg:text-sm font-medium border border-slate-600 disabled:opacity-50 disabled:cursor-default hover:bg-slate-700 active:scale-95 transition-transform"
          >
            Previous
          </button>
          <button
            onClick={handleSkip}
            disabled={interactionDisabled}
            className="px-4 lg:px-5 py-2 lg:py-2.5 rounded-lg lg:rounded-xl bg-amber-500/90 text-slate-950 text-xs lg:text-sm font-medium border border-amber-400 disabled:opacity-50 disabled:cursor-default hover:bg-amber-400 active:scale-95 transition-transform"
          >
            Skip
          </button>
          {currentQuestionIndex < quizData.questions.length - 1 && (
            <button
              onClick={handleNext}
              disabled={interactionDisabled || !currentAnsweredOrSkipped}
              className="px-4 lg:px-5 py-2 lg:py-2.5 rounded-lg lg:rounded-xl bg-sky-500 text-white text-xs lg:text-sm font-medium border border-sky-400 disabled:opacity-50 disabled:cursor-default hover:bg-sky-400 active:scale-95 transition-transform"
            >
              Next
            </button>
          )}
          <button
            onClick={handleManualSubmit}
            disabled={
              !allAnsweredOrSkipped || interactionDisabled || submitting
            }
            className="px-5 lg:px-7 py-2 lg:py-2.5 rounded-lg lg:rounded-xl bg-emerald-500 text-slate-950 text-xs lg:text-sm font-bold border border-emerald-300 disabled:opacity-50 disabled:cursor-default hover:bg-emerald-400 active:scale-95 transition-transform"
          >
            {submitting ? "Submitting..." : "Submit Quiz"}
          </button>
        </div>

        {/* Rules / Notes */}
        <div className="w-full max-w-5xl my-3 lg:my-4 text-[11px] lg:text-sm bg-slate-950/90 backdrop-blur-xl p-3 lg:p-5 rounded-xl lg:rounded-2xl border border-slate-800 text-slate-100">
          <h4 className="font-semibold mb-2 text-emerald-300">Note / Rules</h4>
          <ul className="list-disc pl-4 lg:pl-5 space-y-1 lg:space-y-1.5 leading-relaxed">
            <li>
              <span className="font-semibold text-slate-50">Skip:</span> Marks
              the current question as skipped and moves to the next.
            </li>
            <li>
              <span className="font-semibold text-slate-50">Next:</span> Moves
              to the next question. Only enabled if the current question is
              answered or skipped.
            </li>
            <li>
              <span className="font-semibold text-slate-50">Previous:</span>{" "}
              Move back to the previous question. Cannot go before Q1.
            </li>
            <li>
              <span className="font-semibold text-slate-50">Submit:</span>{" "}
              Submit your quiz after answering or skipping all questions.
              Auto‑submit runs when the timer ends.
            </li>
            <li>
              <span className="font-semibold text-slate-50">
                Fixed Duration:
              </span>{" "}
              The quiz has a strict time limit from your start time.
            </li>
            <li>
              <span className="font-semibold text-slate-50">
                Stable Internet:
              </span>{" "}
              Please ensure a good internet connection to avoid issues during
              the quiz or submission.
            </li>
          </ul>
        </div>
      </main>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(15, 23, 42, 0.5);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(52, 211, 153, 0.4);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(52, 211, 153, 0.6);
        }
      `}</style>
    </div>
  );
};

export default AttemptHindiQuiz;
