// src/components/HomePage/HomeQuizBanner2.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const HomeQuizBanner1 = () => {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());

  const [verifyModalOpen, setVerifyModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [verificationResult, setVerificationResult] = useState(null);
  const [verificationMessage, setVerificationMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const quizSchedule = {
    title: "National Olympiad 2025 - PCM + CS + GA",
    start: "2025-11-23T01:00:00",
    durationMinutes: 20,
    courseId: 50,
    quizId: 50,
    totalQuestions: 50,
  };

  const globalQuizEnd = "2025-12-26T23:59:59";

  const quizGlobalStart = new Date(quizSchedule.start);
  const quizGlobalEnd = new Date(globalQuizEnd);

  const isQuizAvailable = currentTime >= quizGlobalStart && currentTime <= quizGlobalEnd;
  const notStarted = currentTime < quizGlobalStart;
  const globalEnded = currentTime > quizGlobalEnd;

  const remainingSecondsToStart = Math.max(
    0,
    Math.floor((quizGlobalStart - currentTime) / 1000)
  );

  const formatCountdown = (secs) => {
    if (isNaN(secs) || secs < 0) return "00:00:00";
    const days = Math.floor(secs / 86400);
    const rem = secs % 86400;
    const hours = Math.floor(rem / 3600);
    const minutes = Math.floor((rem % 3600) / 60);
    const seconds = rem % 60;

    const hh = hours.toString().padStart(2, "0");
    const mm = minutes.toString().padStart(2, "0");
    const ss = seconds.toString().padStart(2, "0");

    if (days > 0) {
      return `${days}d ${hh}:${mm}:${ss}`;
    }
    return `${hh}:${mm}:${ss}`;
  };

  // ✅ localStorage se report check karo (permanent storage)
  const [hasReport, setHasReport] = useState(false);

  useEffect(() => {
    try {
      const storedReportStr = localStorage.getItem(
        `hindi_quiz_report_${quizSchedule.courseId}`
      );
      setHasReport(!!storedReportStr);
    } catch (e) {
      console.error("Error reading existing report:", e);
      setHasReport(false);
    }
  }, [quizSchedule.courseId]);

  const handleAttemptQuiz = () => {
    // 1) Agar report hai to direct View Result
    if (hasReport) {
      try {
        const storedReportStr = localStorage.getItem(
          `hindi_quiz_report_${quizSchedule.courseId}`
        );
        if (storedReportStr) {
          const report = JSON.parse(storedReportStr);
          navigate(`/direct-hindireport/${quizSchedule.courseId}`, {
            state: report,
            replace: true,
          });
          return;
        }
      } catch (e) {
        console.error("Error reading existing report:", e);
      }
    }

    // 2) Global availability check
    if (!isQuizAvailable) {
      if (notStarted) {
        alert("⚠️ Quiz has not started yet! Please wait.");
      } else if (globalEnded) {
        alert("⚠️ Quiz period has ended. No more attempts allowed.");
      }
      return;
    }

    setName("");
    setEmail("");
    setPhoneNumber("");
    setVerificationResult(null);
    setVerificationMessage("");
    setVerifyModalOpen(true);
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

    const now = Date.now();
    if (now < quizGlobalStart.getTime()) {
      setVerificationResult("error");
      setVerificationMessage("⚠️ Quiz has not started yet.");
      return;
    }
    if (now > quizGlobalEnd.getTime()) {
      setVerificationResult("error");
      setVerificationMessage("⚠️ Quiz period has ended.");
      return;
    }

    try {
      setIsSubmitting(true);
      setVerificationResult(null);
      setVerificationMessage("⏳ Processing...");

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
        // ✅ localStorage se bhi hindiQuiz remove karo
        localStorage.removeItem("hindiQuiz");

        const userStartTime = Date.now();

        // ✅ localStorage me save karo (permanent)
        localStorage.setItem(
          "hindiQuiz",
          JSON.stringify({
            user: { name, email, phoneNumber },
            startTime: userStartTime,
            duration: quizSchedule.durationMinutes * 60,
            actualStartTime: userStartTime,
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
        setIsSubmitting(false);
      }
    } catch (error) {
      console.error(error);
      setVerificationResult("error");
      setVerificationMessage("❌ Network error. Please try again.");
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // ✅ Dynamic status badge text
  let statusText = "Upcoming Quiz";
  if (hasReport) statusText = "Quiz Attempted";
  else if (isQuizAvailable) statusText = "Quiz Available";
  else if (globalEnded) statusText = "Quiz Closed";

  // ✅ Dynamic button text & disabled state
  let buttonLabel = "Attempt Quiz";
  let buttonDisabled = false;

  if (hasReport) {
    buttonLabel = "View Result";
    buttonDisabled = false;
  } else if (isQuizAvailable) {
    buttonLabel = "Attempt Quiz";
    buttonDisabled = false;
  } else if (globalEnded) {
    buttonLabel = "Quiz Closed";
    buttonDisabled = true;
  } else if (notStarted) {
    buttonLabel = "Quiz starts soon";
    buttonDisabled = true;
  }

  return (
    <div className="w-full">
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -4 }}
        transition={{ type: "spring", stiffness: 220, damping: 20 }}
        className="relative rounded-[26px] border border-slate-800 bg-slate-950/95 px-5 sm:px-7 lg:px-10 py-6 sm:py-7 lg:py-8 flex flex-col xl:flex-row items-start xl:items-center justify-between gap-6 sm:gap-7 shadow-[0_0_55px_rgba(59,130,246,0.4)] overflow-hidden"
      >
        {/* Blue accent ribbons for Olympiad */}
        <div className="pointer-events-none absolute inset-y-4 -left-1.5 w-2 rounded-full bg-gradient-to-b from-blue-400 via-indigo-500 to-purple-500" />
        <div className="pointer-events-none absolute inset-x-12 top-0 h-1.5 bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500 rounded-b-full opacity-80" />
        <div className="pointer-events-none absolute -right-20 top-6 h-40 w-40 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-10 h-44 w-44 rounded-full bg-purple-500/10 blur-3xl" />

        {/* Left: info */}
        <div className="space-y-3 w-full xl:w-[60%]">
          <div className="flex flex-wrap items-center gap-2 text-[11px] sm:text-xs font-semibold">
            <span className="inline-flex items-center gap-2 rounded-full bg-slate-900/90 px-3 py-1 text-blue-300 border border-blue-400/50">
              <span className="h-2 w-2 rounded-full bg-blue-400 animate-pulse" />
              {statusText}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-slate-900/90 px-3 py-1 text-purple-200 border border-purple-400/50">
              🏆 National Olympiad
            </span>
          </div>

          <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-slate-50 flex items-center gap-2">
            <span className="text-2xl sm:text-3xl">🎓</span>
            {quizSchedule.title}
          </h2>

          <p className="text-xs sm:text-sm md:text-base text-slate-200 max-w-2xl">
            Challenge yourself with {quizSchedule.totalQuestions} questions covering
            Physics, Chemistry, Mathematics, Computer Science, and General Awareness.
            Each question carries 1 mark. You get {quizSchedule.durationMinutes} minutes
            from when you start.
          </p>

          <p className="text-[11px] sm:text-xs text-slate-400">
            📚 Total Questions: {quizSchedule.totalQuestions} • ⏱️ Duration:{" "}
            {quizSchedule.durationMinutes} minutes (from your start time) • 🎯 For 12th+ students
          </p>
        </div>

        {/* Right: timers + action */}
        <div className="w-full xl:w-[40%] flex flex-col items-stretch xl:items-end gap-3 sm:gap-4">
          {/* Timers box */}
          <div className="flex flex-col gap-1.5 text-[11px] sm:text-xs text-slate-200 bg-slate-900/95 border border-slate-700 rounded-2xl px-3.5 py-3 min-w-[240px]">
            {notStarted && !hasReport && (
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-400 flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-blue-400 animate-pulse" />
                  Quiz starts in
                </span>
                <span className="font-mono font-semibold text-blue-300">
                  {formatCountdown(remainingSecondsToStart)}
                </span>
              </div>
            )}
            {isQuizAvailable && !hasReport && (
              <div className="text-center text-blue-300">
                ✅ Quiz is available! You get {quizSchedule.durationMinutes} minutes from when you start.
              </div>
            )}
            {globalEnded && !hasReport && (
              <div className="text-center text-slate-300">
                ⏹ Quiz period has ended. No more attempts allowed.
              </div>
            )}
            {hasReport && (
              <div className="text-center text-blue-300">
                ✅ Quiz submitted – you can view your result.
              </div>
            )}
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-2 w-full xl:w-auto">
            <button
              onClick={handleAttemptQuiz}
              disabled={buttonDisabled}
              className={`flex-1 sm:flex-none px-4 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold rounded-lg shadow transition ${
                buttonDisabled && !hasReport
                  ? "bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed"
                  : "bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:from-blue-400 hover:to-purple-400"
              }`}
            >
              {buttonLabel}
            </button>
          </div>
        </div>
      </motion.div>

      {/* Verification Modal */}
      <AnimatePresence>
        {verifyModalOpen && (
          <motion.div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ opacity: 0, y: -40, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.9 }}
              className="bg-slate-950 text-white p-6 w-11/12 max-w-md rounded-2xl shadow-2xl border border-slate-700 max-h-[90vh] overflow-y-auto"
            >
              <h2 className="text-xl font-bold mb-2 text-blue-300">
                Start National Olympiad 2025
              </h2>
              <p className="text-sm text-slate-300 mb-4">
                ⚠️ Please enter correct details (Name, Email, Phone) to begin
                the quiz. Your {quizSchedule.durationMinutes}-minute timer will start after verification.
              </p>

              <input
                type="text"
                placeholder="Full Name"
                className="w-full px-4 py-2 mb-3 rounded-lg border border-slate-700 bg-slate-900 text-white text-sm"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full px-4 py-2 mb-3 rounded-lg border border-slate-700 bg-slate-900 text-white text-sm"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <input
                type="text"
                placeholder="Phone Number (10 digits)"
                className="w-full px-4 py-2 mb-4 rounded-lg border border-slate-700 bg-slate-900 text-white text-sm"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
              />

              <div className="bg-slate-900/80 p-4 rounded-lg mb-4 border border-blue-400/30">
                <h3 className="text-lg font-bold text-blue-300 mb-2">
                  📌 Rules & Guidelines
                </h3>
                <ul className="list-decimal list-inside text-xs space-y-2 text-slate-200">
                  <li>Ensure you have a stable internet connection.</li>
                  <li>You get exactly <span className="font-semibold text-blue-300">{quizSchedule.durationMinutes} minutes</span> from your start time.</li>
                  <li>Please provide correct details (Name, Email, Phone).</li>
                  <li>
                    Join our{" "}
                    <a
                      href="https://chat.whatsapp.com/GkKDb1xXc581zzCfNeLgyo"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-300 underline hover:text-blue-200"
                    >
                      WhatsApp Group
                    </a>{" "}
                    for updates.
                  </li>
                  <li>
                    Each question carries{" "}
                    <span className="font-semibold text-blue-300">1 mark</span>.
                  </li>
                  <li>
                    In case of a tie, the participant who completes the quiz in{" "}
                    <span className="font-semibold text-blue-300">
                      less time
                    </span>{" "}
                    will get a higher rank.
                  </li>
                  <li>
                    This is a comprehensive test covering{" "}
                    <span className="font-semibold text-blue-300">
                      Physics, Chemistry, Mathematics, Computer Science & General Awareness
                    </span>
                    .
                  </li>
                </ul>
              </div>

              <button
                onClick={startQuiz}
                disabled={isSubmitting}
                className={`w-full py-2 font-semibold rounded-lg text-sm transition ${
                  isSubmitting
                    ? "bg-slate-700 text-slate-300 cursor-not-allowed"
                    : "bg-gradient-to-r from-blue-400 to-purple-500 text-slate-950 hover:from-blue-300 hover:to-purple-400"
                }`}
              >
                {isSubmitting ? "⏳ Processing..." : "Start Olympiad"}
              </button>

              {verificationResult && (
                <p
                  className={`mt-4 font-semibold text-sm ${
                    verificationResult === "success"
                      ? "text-blue-400"
                      : "text-red-400"
                  }`}
                >
                  {verificationMessage}
                </p>
              )}

              <button
                onClick={() => setVerifyModalOpen(false)}
                className="mt-4 text-xs text-slate-400 hover:text-slate-200 hover:underline"
              >
                Cancel
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default HomeQuizBanner1;
