// src/components/HomePage/HomeQuizBanner.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import img from "../../assets/images/img.jpg";

const HomeQuizBanner = () => {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());

  const [verifyModalOpen, setVerifyModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [verificationResult, setVerificationResult] = useState(null);
  const [verificationMessage, setVerificationMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ✅ Ambedkar Punyatithi quiz config (10 mins, 30 questions)
  const quizSchedule = {
    title: "Dr. B. R. Ambedkar Punyatithi Quiz Competition",
    start: "2025-12-06T10:00:00", // 6 Dec, 10:00 AM
    durationMinutes: 10,
    courseId: 53,
    quizId: 53,
    totalQuestions: 30,
  };

  // ✅ Quiz attempt window (changeable)
  const globalQuizEnd = "2025-12-06T11:00:00";

  const quizGlobalStart = new Date(quizSchedule.start);
  const quizGlobalEnd = new Date(globalQuizEnd);

  // ✅ Registration window: till 05 Dec 11:59 PM (i.e. 06 Dec 00:00:00)
  const registrationEnd = new Date("2025-12-06T00:00:00");

  // ✅ Derived flags
  const isRegistrationOpen = currentTime < registrationEnd;
  const isQuizAvailable =
    currentTime >= quizGlobalStart && currentTime <= quizGlobalEnd;
  const notStarted = currentTime < quizGlobalStart;
  const globalEnded = currentTime > quizGlobalEnd;

  // ✅ Countdowns
  const secondsToRegistrationEnd = Math.max(
    0,
    Math.floor((registrationEnd - currentTime) / 1000)
  );

  const secondsToQuizStart = Math.max(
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

  // ✅ Format date/time for display
  const formatDateTime = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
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

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleAttemptOrRegister = () => {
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

    // 2) Registration phase → go to registration page
    if (isRegistrationOpen) {
      navigate("/quiz-registration");
      return;
    }

    // 3) Quiz LIVE → open verification modal
    if (isQuizAvailable) {
      setName("");
      setEmail("");
      setPhoneNumber("");
      setVerificationResult(null);
      setVerificationMessage("");
      setVerifyModalOpen(true);
      return;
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
        localStorage.removeItem("hindiQuiz");

        const userStartTime = Date.now();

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

  // ✅ Dynamic status badge text
  let statusText = "Upcoming Quiz";
  if (hasReport) statusText = "Quiz Attempted";
  else if (isQuizAvailable) statusText = "Quiz Live";
  else if (globalEnded) statusText = "Quiz Ended";
  else if (isRegistrationOpen) statusText = "Registration Open";

  // ✅ Dynamic main button text & disabled state
  let buttonLabel = "";
  let buttonDisabled = false;

  if (hasReport) {
    buttonLabel = "View Result";
    buttonDisabled = false;
  } else if (isRegistrationOpen) {
    buttonLabel = "Register Now";
    buttonDisabled = false;
  } else if (!isRegistrationOpen && notStarted) {
    buttonLabel = "Quiz starts soon";
    buttonDisabled = true;
  } else if (isQuizAvailable) {
    buttonLabel = "Attempt Quiz";
    buttonDisabled = false;
  } else if (globalEnded) {
    buttonLabel = "Quiz Ended";
    buttonDisabled = true;
  } else {
    buttonLabel = "Quiz starts soon";
    buttonDisabled = true;
  }

  return (
    <div className="w-full">
      {/* Ambedkar quote strip */}
      <div className="mb-3 text-center text-[13px] sm:text-sm text-amber-300 font-semibold tracking-wide bg-slate-900/60 py-2 rounded-md border border-amber-500/40 shadow-[0_0_15px_rgba(255,193,7,0.25)]">
        “Educate, Agitate, Organize” — Dr. B. R. Ambedkar
      </div>

      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -4 }}
        transition={{ type: "spring", stiffness: 220, damping: 20 }}
        className="relative rounded-[26px] border border-slate-800 bg-slate-950/95 px-4 sm:px-7 lg:px-10 py-5 sm:py-7 lg:py-8 flex flex-col xl:flex-row items-stretch justify-between gap-5 sm:gap-7 shadow-[0_0_55px_rgba(15,118,110,0.4)] overflow-hidden"
      >
        {/* Tiranga ribbons */}
        <div className="pointer-events-none absolute inset-y-4 -left-1.5 w-2 rounded-full bg-gradient-to-b from-orange-400 via-white to-emerald-400" />
        <div className="pointer-events-none absolute inset-x-12 top-0 h-1.5 bg-gradient-to-r from-orange-400 via-white to-emerald-400 rounded-b-full opacity-80" />
        <div className="pointer-events-none absolute -right-20 top-6 h-40 w-40 rounded-full bg-orange-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-10 h-44 w-44 rounded-full bg-emerald-400/10 blur-3xl" />

        {/* MOBILE IMAGE TOP */}
        <div className="w-full flex justify-center mb-2 md:mb-0 xl:hidden">
          <div className="h-28 w-28 sm:h-32 sm:w-32 rounded-2xl overflow-hidden border-2 border-amber-400 shadow-[0_0_24px_rgba(250,204,21,0.4)] bg-slate-900/80">
            <img
              src={img}
              alt="Dr. B. R. Ambedkar"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Left: info */}
        <div className="space-y-3 w-full xl:w-[45%]">
          <div className="flex flex-wrap items-center gap-2 text-[11px] sm:text-xs font-semibold">
            <span className="inline-flex items-center gap-2 rounded-full bg-slate-900/90 px-3 py-1 text-emerald-300 border border-emerald-400/50">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              {statusText}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-slate-900/90 px-3 py-1 text-amber-200 border border-amber-400/50">
              🕯️ Ambedkar Punyatithi Special
            </span>
          </div>

          <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-slate-50 flex items-center gap-2">
            <span className="text-2xl sm:text-3xl">🕯️</span>
            {quizSchedule.title}
          </h2>

          <p className="text-xs sm:text-sm md:text-base text-slate-200 max-w-2xl">
            Pay tribute to Dr. B. R. Ambedkar and test your knowledge with{" "}
            {quizSchedule.totalQuestions} questions, each carrying 1 mark. You
            get {quizSchedule.durationMinutes} minutes from when you start.
          </p>

          {/* ✅ Quiz Window Timing Info */}
          <div className="bg-slate-900/60 border border-slate-700/50 rounded-xl p-3 text-[11px] sm:text-xs text-slate-300 space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="text-amber-300">📝</span>
              <span>
                <span className="font-semibold text-slate-200">
                  Registration closes:
                </span>{" "}
                {formatDateTime(registrationEnd.toISOString())}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-emerald-400">🕙</span>
              <span>
                <span className="font-semibold text-slate-200">
                  Quiz Opens:
                </span>{" "}
                {formatDateTime(quizSchedule.start)}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-rose-400">🕔</span>
              <span>
                <span className="font-semibold text-slate-200">
                  Quiz Closes:
                </span>{" "}
                {formatDateTime(globalQuizEnd)}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-amber-400">⏱️</span>
              <span>
                <span className="font-semibold text-slate-200">Duration:</span>{" "}
                {quizSchedule.durationMinutes} minutes (from your start time)
              </span>
            </div>
          </div>

          <p className="text-[11px] sm:text-xs text-slate-400">
            📚 Total Questions: {quizSchedule.totalQuestions} • 🏆 Open for all
            participants
          </p>
        </div>

        {/* Desktop image (center on xl+) */}
        <div className="hidden xl:flex w-full xl:w-auto justify-center">
          <div className="h-32 w-32 sm:h-40 sm:w-40 rounded-2xl overflow-hidden border-2 border-amber-400 shadow-[0_0_30px_rgba(250,204,21,0.4)] bg-slate-900/80">
            <img
              src={img}
              alt="Dr. B. R. Ambedkar"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Right: timers + action */}
        <div className="w-full xl:w-[35%] flex flex-col items-stretch xl:items-end gap-3 sm:gap-4">
          {/* Timers box */}
          <div className="flex flex-col gap-2 text-[11px] sm:text-xs text-slate-200 bg-slate-900/95 border border-slate-700 rounded-2xl px-3.5 py-3 min-w-[240px]">
            {/* Registration timer */}
            {!hasReport && isRegistrationOpen && (
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-300 flex items-center gap-1">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-400" />
                  </span>
                  Registration ends in
                </span>
                <span className="font-mono font-semibold text-amber-300">
                  {formatCountdown(secondsToRegistrationEnd)}
                </span>
              </div>
            )}

            {/* Quiz start timer */}
            {!hasReport && notStarted && (
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-300 flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-orange-400 animate-pulse" />
                  Quiz starts in
                </span>
                <span className="font-mono font-semibold text-orange-300">
                  {formatCountdown(secondsToQuizStart)}
                </span>
              </div>
            )}

            {isQuizAvailable && !hasReport && (
              <div className="text-center text-emerald-300">
                ✅ Quiz is LIVE – you can attempt now.
              </div>
            )}

            {globalEnded && !hasReport && (
              <div className="text-center text-slate-300">
                ⏹ Quiz period has ended. No more attempts allowed.
              </div>
            )}

            {hasReport && (
              <div className="text-center text-emerald-300">
                ✅ Quiz submitted – you can view your result.
              </div>
            )}
          </div>

          {/* Single main button: Register / Starts Soon / Attempt / View Result */}
          <div className="flex w-full xl:w-auto">
            <button
              onClick={handleAttemptOrRegister}
              disabled={buttonDisabled}
              className={`flex-1 px-4 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold rounded-lg shadow transition ${
                buttonDisabled && !hasReport
                  ? "bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed"
                  : "bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 hover:from-amber-300 hover:to-yellow-400"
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
              <h2 className="text-xl font-bold mb-2 text-emerald-300">
                Start Ambedkar Punyatithi Quiz
              </h2>
              <p className="text-sm text-slate-300 mb-4">
                ⚠️ Please enter correct details (Name, Email, Phone) to begin
                the quiz. Your {quizSchedule.durationMinutes}-minute timer will
                start after verification.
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

              <div className="bg-slate-900/80 p-4 rounded-lg mb-4 border border-emerald-400/30">
                <h3 className="text-lg font-bold text-emerald-300 mb-2">
                  📌 Rules & Guidelines
                </h3>
                <ul className="list-decimal list-inside text-xs space-y-2 text-slate-200">
                  <li>Ensure you have a stable internet connection.</li>
                  <li>
                    You get exactly{" "}
                    <span className="font-semibold text-emerald-300">
                      {quizSchedule.durationMinutes} minutes
                    </span>{" "}
                    from your start time.
                  </li>
                  <li>Please provide correct details (Name, Email, Phone).</li>
                  <li>
                    Each question carries{" "}
                    <span className="font-semibold text-emerald-300">
                      1 mark
                    </span>
                    .
                  </li>
                  <li>
                    In case of a tie, the participant who completes the quiz in{" "}
                    <span className="font-semibold text-emerald-300">
                      less time
                    </span>{" "}
                    will get a higher rank.
                  </li>
                </ul>
              </div>

              <button
                onClick={startQuiz}
                disabled={isSubmitting}
                className={`w-full py-2 font-semibold rounded-lg text-sm transition ${
                  isSubmitting
                    ? "bg-slate-700 text-slate-300 cursor-not-allowed"
                    : "bg-gradient-to-r from-emerald-400 to-sky-500 text-slate-950 hover:from-emerald-300 hover:to-sky-400"
                }`}
              >
                {isSubmitting ? "⏳ Processing..." : "Start Quiz"}
              </button>

              {verificationResult && (
                <p
                  className={`mt-4 font-semibold text-sm ${
                    verificationResult === "success"
                      ? "text-emerald-400"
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

export default HomeQuizBanner;
