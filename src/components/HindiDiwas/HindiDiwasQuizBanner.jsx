// src/components/ConstitutionDayQuizBanner.jsx
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const ConstitutionDayQuizBanner = () => {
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
    title: "Constitution Day Quiz Competition",
    start: "2025-11-26T10:00:00",
    durationMinutes: 60,
    courseId: 44,
    quizId: 44,
    totalQuestions: 25,
  };

  const registrationDeadline = "2025-11-25T23:59:59";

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
    if (now < quizStart.getTime()) {
      setVerificationResult("error");
      setVerificationMessage("⚠️ Quiz window has not started yet.");
      return;
    }
    if (now > quizEnd.getTime()) {
      setVerificationResult("error");
      setVerificationMessage("⚠️ Quiz window is over.");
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
        // Purana state clear karke fresh quiz set karo
        sessionStorage.removeItem("hindiQuiz");
        sessionStorage.removeItem(
          `hindi_quiz_report_${quizSchedule.courseId}`
        );

        sessionStorage.setItem(
          "hindiQuiz",
          JSON.stringify({
            user: { name, email, phoneNumber },
            startTime: quizStart.getTime(),
            duration: quizSchedule.durationMinutes * 60,
            actualStartTime: Date.now(), // ✅ real start for timeTaken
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

  const statusLabel = ended
    ? "Quiz Ended"
    : isActive
    ? "Ongoing Quiz"
    : "Upcoming Quiz";

  const statusColor = ended
    ? "bg-slate-800 text-slate-200 border-slate-500"
    : isActive
    ? "bg-emerald-500/15 text-emerald-300 border-emerald-400/70"
    : "bg-amber-500/20 text-amber-300 border-amber-400/70";

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-4 lg:px-0 py-4 sm:py-6 font-sans">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-950/95 shadow-[0_0_45px_rgba(16,185,129,0.35)] px-4 sm:px-6 py-5 sm:py-6 flex flex-col lg:flex-row gap-5"
      >
        {/* Tiranga top border */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-orange-400 via-white to-emerald-400" />

        {/* Soft tiranga bands */}
        <div className="pointer-events-none absolute inset-0 opacity-15 mix-blend-screen">
          <div className="h-1/3 w-full bg-gradient-to-r from-orange-500/50 via-transparent to-transparent" />
          <div className="h-1/3 w-full bg-gradient-to-r from-slate-50/40 via-transparent to-transparent" />
          <div className="h-1/3 w-full bg-gradient-to-r from-emerald-500/50 via-transparent to-transparent" />
        </div>

        {/* Timers top-right */}
        <div className="absolute top-4 right-4 space-y-1 text-[11px] sm:text-xs z-10">
          {registrationOpen && !isActive && (
            <div className="px-3 py-1 rounded-full bg-slate-950/90 border border-emerald-400/70 text-emerald-200 font-mono">
              📝 Registration ends in {formatTime(remainingSecondsToRegister)}
            </div>
          )}
          {notStarted && (
            <div className="px-3 py-1 rounded-full bg-slate-950/90 border border-amber-400/70 text-amber-300 font-mono flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
              Starts in {formatTime(remainingSecondsToStart)}
            </div>
          )}
          {isActive && !ended && (
            <div className="px-3 py-1 rounded-full bg-slate-950/90 border border-emerald-400/70 text-emerald-200 font-mono">
              🔥 Quiz ends in {formatTime(remainingSecondsToEnd)}
            </div>
          )}
          {ended && (
            <div className="px-3 py-1 rounded-full bg-slate-950/90 border border-slate-500 text-slate-200 text-center">
              ⏹ This quiz has ended
            </div>
          )}
        </div>

        {/* LEFT content */}
        <div className="relative z-10 w-full lg:w-2/3 space-y-3 pr-0 lg:pr-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-slate-950/80 border border-slate-700 px-3 py-1 text-[11px] sm:text-xs">
            <span className={`px-2 py-[2px] rounded-full border ${statusColor}`}>
              {statusLabel}
            </span>
            <span className="text-slate-300">
              • National Constitution Day Quiz
            </span>
          </div>

          <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-50 drop-shadow leading-snug">
            Constitution Day{" "}
            <span className="bg-[linear-gradient(to_right,#ff9933,#ffffff,#138808)] bg-clip-text text-transparent">
              Quiz Competition
            </span>
          </h1>

          <p className="text-xs sm:text-sm md:text-base text-slate-200 max-w-xl">
            Understand the spirit of the{" "}
            <span className="font-semibold text-emerald-300">
              Constitution of India
            </span>{" "}
            with{" "}
            <span className="font-semibold text-emerald-300">
              {quizSchedule.totalQuestions} objective questions
            </span>{" "}
            on Preamble, Fundamental Rights, Duties and key Articles in{" "}
            <span className="font-semibold text-emerald-300">
              {quizSchedule.durationMinutes} minutes
            </span>
            .
          </p>

          <p className="text-[11px] sm:text-xs text-slate-400">
            📚 Ideal for school & college students • 🏅 E‑certificates for
            meritorious participants • 🇮🇳 Celebrate Constitution Day with
            informed awareness
          </p>

          <div className="flex flex-col sm:flex-row gap-2 mt-3">
            {registrationOpen && !isActive && (
              <button
                onClick={handleRegister}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-400 to-emerald-400 text-slate-950 text-sm sm:text-base font-semibold shadow-lg hover:brightness-110 transition"
              >
                Register Now
              </button>
            )}
            {isActive && !ended && (
              <button
                onClick={handleAttemptQuiz}
                className="px-5 py-2.5 rounded-xl bg-sky-500 text-white text-sm sm:text-base font-semibold shadow-lg hover:bg-sky-400 transition"
              >
                🚀 Attempt Quiz
              </button>
            )}
            {!registrationOpen && !isActive && !ended && (
              <button
                disabled
                className="px-5 py-2.5 rounded-xl bg-slate-800 text-slate-400 text-sm sm:text-base font-semibold border border-slate-700 cursor-not-allowed"
              >
                Registration Closed
              </button>
            )}
          </div>
        </div>

        {/* RIGHT: info card */}
        <div className="relative z-10 w-full lg:w-1/3 flex items-stretch">
          <div className="w-full rounded-2xl bg-slate-950/90 border border-slate-700 px-4 py-4 flex flex-col justify-between">
            <div className="mb-3 h-1 rounded-full bg-gradient-to-r from-orange-400 via-white to-emerald-400" />
            <div className="space-y-2 text-xs sm:text-sm text-slate-200">
              <p className="font-semibold text-slate-100">
                Quiz details at a glance
              </p>
              <p>
                📅 Occasion:{" "}
                <span className="font-semibold text-emerald-300">
                  Constitution Day (26 November)
                </span>
              </p>
              <p>
                ⏱ Duration:{" "}
                <span className="font-semibold text-emerald-300">
                  {quizSchedule.durationMinutes} minutes
                </span>
              </p>
              <p>
                🔢 Questions:{" "}
                <span className="font-semibold text-emerald-300">
                  {quizSchedule.totalQuestions}
                </span>
              </p>
              <p>
                📍 Mode:{" "}
                <span className="font-semibold text-emerald-300">
                  Online objective quiz
                </span>
              </p>
            </div>
            <p className="mt-3 text-[11px] text-slate-400">
              Read each question carefully. Once the timer ends, your responses
              will be auto‑submitted and cannot be changed.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Verification Modal */}
      {verifyModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.96 }}
            className="bg-slate-950 text-white p-6 w-11/12 max-w-md rounded-2xl shadow-2xl border border-slate-700 max-h-[90vh] overflow-y-auto"
          >
            <h2 className="text-xl font-bold mb-2 bg-[linear-gradient(to_right,#ff9933,#ffffff,#138808)] bg-clip-text text-transparent">
              Start Constitution Day Quiz
            </h2>
            <p className="text-sm text-slate-300 mb-4">
              ⚠️ Please enter correct details (Name, Email, Phone) to begin the
              quiz.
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
                <li>You must submit the quiz before the timer runs out.</li>
                <li>Please provide correct details (Name, Email, Phone).</li>
                <li>
                  Join our{" "}
                  <a
                    href="https://chat.whatsapp.com/CvpWy3AwDxuJ9jJYBEgk4j?mode=ems_copy_t"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-300 underline hover:text-emerald-200"
                  >
                    WhatsApp Group
                  </a>{" "}
                  for updates.
                </li>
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
                  : "bg-[linear-gradient(to_right,#ff9933,#ffffff,#138808)] text-slate-950 hover:brightness-110"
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
        </div>
      )}
    </div>
  );
};

export default ConstitutionDayQuizBanner;
