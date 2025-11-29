// src/pages/DirectHindiReport.jsx
import React, { useMemo } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { CheckCircle, Clock, User, Mail, Phone } from "lucide-react";

const DirectHindiReport = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { courseId } = useParams();

  const safeParse = (str) => {
    try {
      return JSON.parse(str);
    } catch {
      return null;
    }
  };

  // 1) Try state, 2) fallback to sessionStorage, 3) else null
  const report = useMemo(() => {
    if (location.state && typeof location.state === "object") {
      return location.state;
    }
    if (!courseId) return null;
    const stored = sessionStorage.getItem(`hindi_quiz_report_${courseId}`);
    return stored ? safeParse(stored) : null;
  }, [location.state, courseId]);

  const clearAndGoHome = () => {
    if (courseId) {
      sessionStorage.removeItem(`hindi_quiz_report_${courseId}`);
    }
    sessionStorage.removeItem("hindiQuiz");
    navigate("/", { replace: true });
  };

  if (!report) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-slate-950 text-white">
        <p className="text-lg font-semibold mb-4">⚠️ No report found!</p>
        <button
          onClick={clearAndGoHome}
          className="px-6 py-3 bg-emerald-500 text-slate-950 rounded-xl font-bold shadow-lg hover:bg-emerald-400 transition"
        >
          Go Home
        </button>
      </div>
    );
  }

  const {
    user = {},
    score = 0,
    timeTaken = 0,
    selectedAnswers = {},
    skippedQuestions = [],
    title,
    totalQuestions,
    totalMarks,
    autoSubmitted,
  } = report;

  const formatTime = (secs) => {
    const safeSecs = Number.isFinite(secs) && secs >= 0 ? secs : 0;
    const h = String(Math.floor(safeSecs / 3600)).padStart(2, "0");
    const m = String(Math.floor((safeSecs % 3600) / 60)).padStart(2, "0");
    const s = String(safeSecs % 60).padStart(2, "0");
    return `${h}:${m}:${s}`;
  };

  const handlePrint = () => {
    window.print();
  };

  const attemptedCount = Object.keys(selectedAnswers || {}).length;
  const skippedCount = Array.isArray(skippedQuestions)
    ? skippedQuestions.length
    : 0;
  const totalMarksFinal = totalMarks || totalQuestions || 25;

  const name = user?.name || "Anonymous participant";
  const email = user?.email || "Not provided";
  const phoneNumber = user?.phoneNumber || "Not provided";

  return (
    <div
      className="print-force-colors min-h-screen flex items-center justify-center px-3 sm:px-4 py-6 bg-slate-950 text-white"
      style={{
        background:
          "radial-gradient(circle at top, rgba(45,212,191,0.18), transparent 55%), radial-gradient(circle at bottom, rgba(59,130,246,0.25), transparent 55%), #020617",
      }}
    >
      <div className="print-force-colors w-full max-w-3xl sm:max-w-4xl bg-slate-950/85 backdrop-blur-2xl rounded-3xl shadow-[0_0_60px_rgba(16,185,129,0.35)] border border-slate-800 p-5 sm:p-7 md:p-8">
        {/* Header */}
        <div className="text-center mb-6">
          <p className="text-[11px] sm:text-xs uppercase tracking-[0.35em] text-emerald-300 mb-2">
            Quiz report
          </p>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-emerald-300 via-cyan-300 to-sky-300 bg-clip-text text-transparent drop-shadow print:text-emerald-600">
            {title || "Hindi Quiz"}
          </h1>
          {autoSubmitted && (
            <p className="mt-1 text-[11px] sm:text-xs text-amber-300 print:text-amber-600">
              ⏱ Auto-submitted when time was over
            </p>
          )}
        </div>

        {/* User Info */}
        <div className="grid md:grid-cols-3 gap-4 sm:gap-5 mb-7 text-slate-100 print:text-slate-900">
          <div className="print-force-colors flex items-center gap-3 bg-slate-900/80 p-3.5 rounded-2xl border border-slate-700 print:bg-slate-100 print:border-slate-300">
            <div className="p-2 rounded-xl bg-emerald-500/15 text-emerald-300 flex-shrink-0 print:bg-emerald-100 print:text-emerald-700">
              <User size={20} />
            </div>
            <div className="text-xs sm:text-sm min-w-0">
              <p className="text-slate-400 print:text-slate-600">Name</p>
              <p className="font-semibold truncate print:text-slate-900">{name}</p>
            </div>
          </div>
          <div className="print-force-colors flex items-center gap-3 bg-slate-900/80 p-3.5 rounded-2xl border border-slate-700 print:bg-slate-100 print:border-slate-300">
            <div className="p-2 rounded-xl bg-sky-500/15 text-sky-300 flex-shrink-0 print:bg-sky-100 print:text-sky-700">
              <Mail size={20} />
            </div>
            <div className="text-xs sm:text-sm min-w-0">
              <p className="text-slate-400 print:text-slate-600">Email</p>
              <p className="font-semibold truncate print:text-slate-900">{email}</p>
            </div>
          </div>
          <div className="print-force-colors flex items-center gap-3 bg-slate-900/80 p-3.5 rounded-2xl border border-slate-700 print:bg-slate-100 print:border-slate-300">
            <div className="p-2 rounded-xl bg-amber-500/15 text-amber-300 flex-shrink-0 print:bg-amber-100 print:text-amber-700">
              <Phone size={20} />
            </div>
            <div className="text-xs sm:text-sm min-w-0">
              <p className="text-slate-400 print:text-slate-600">Phone</p>
              <p className="font-semibold truncate print:text-slate-900">{phoneNumber}</p>
            </div>
          </div>
        </div>

        {/* Score & Time */}
        <div className="flex flex-col md:flex-row justify-center md:justify-between items-stretch gap-4 sm:gap-6 mb-7">
          <div className="print-force-colors flex-1 bg-gradient-to-br from-emerald-500/20 via-emerald-500/10 to-slate-900/80 px-5 py-4 rounded-2xl flex flex-col items-center shadow-lg border border-emerald-400/60 print:bg-emerald-50 print:border-emerald-300">
            <CheckCircle className="text-emerald-300 mb-1.5 print:text-emerald-600" size={32} />
            <p className="text-sm font-semibold text-slate-100 print:text-slate-900">Score</p>
            <p className="text-2xl sm:text-3xl font-extrabold text-emerald-200 mt-1 print:text-emerald-700">
              {score} / {totalMarksFinal}
            </p>
          </div>
          <div className="print-force-colors flex-1 bg-gradient-to-br from-sky-500/20 via-sky-500/10 to-slate-900/80 px-5 py-4 rounded-2xl flex flex-col items-center shadow-lg border border-sky-400/60 print:bg-sky-50 print:border-sky-300">
            <Clock className="text-sky-300 mb-1.5 print:text-sky-600" size={32} />
            <p className="text-sm font-semibold text-slate-100 print:text-slate-900">
              Time Taken
            </p>
            <p className="text-2xl sm:text-3xl font-extrabold text-sky-200 mt-1 print:text-sky-700">
              {formatTime(timeTaken)}
            </p>
          </div>
        </div>

        {/* Summary */}
        <div className="print-force-colors bg-slate-900/80 rounded-2xl p-5 shadow-inner mb-7 border border-slate-800 print:bg-slate-100 print:border-slate-300">
          <h2 className="text-lg sm:text-xl font-bold mb-3 text-emerald-300 print:text-emerald-700">
            Summary
          </h2>
          <p className="mb-1 text-sm print:text-slate-900">
            ✅ Attempted:{" "}
            <span className="font-semibold text-emerald-300 print:text-emerald-700">
              {attemptedCount}
            </span>
          </p>
          <p className="mb-1 text-sm print:text-slate-900">
            ⏭ Skipped:{" "}
            <span className="font-semibold text-amber-300 print:text-amber-700">
              {skippedCount}
            </span>
          </p>
          <p className="mb-1 text-sm print:text-slate-900">
            ❓ Total Questions:{" "}
            <span className="font-semibold text-slate-100 print:text-slate-900">
              {totalQuestions || attemptedCount + skippedCount || "-"}
            </span>
          </p>
        </div>

        {/* Actions - Hidden in print */}
        <div className="flex flex-col md:flex-row justify-between gap-4 no-print">
          <button
            onClick={handlePrint}
            className="px-6 py-3 rounded-xl bg-emerald-500 text-slate-950 hover:bg-emerald-400 font-bold shadow-lg transition text-sm"
          >
            🖨 Print / Save as PDF
          </button>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="https://chat.whatsapp.com/GkKDb1xXc581zzCfNeLgyo"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-500 font-bold text-center shadow-lg transition text-sm"
            >
              📢 Join WhatsApp Group
            </a>
            <button
              onClick={clearAndGoHome}
              className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 font-semibold shadow-lg transition text-sm"
            >
              ⟵ Back to Home
            </button>
          </div>
        </div>
      </div>

      {/* Enhanced Print Styles */}
      <style>{`
        @media print {
          /* Force color printing */
          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            color-adjust: exact !important;
          }

          /* Hide buttons and links */
          .no-print,
          button:not(.print-show),
          a:not(.print-show) {
            display: none !important;
          }

          /* Clean background for print */
          body {
            background: white !important;
          }

          /* Remove shadows and blur effects */
          * {
            box-shadow: none !important;
            backdrop-filter: none !important;
            -webkit-backdrop-filter: none !important;
          }

          /* Ensure borders print */
          [class*="border-"] {
            border-color: currentColor !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }

          /* Force gradient backgrounds to solid */
          [class*="gradient"] {
            background-image: none !important;
          }

          /* Page setup */
          @page {
            margin: 1.5cm;
            size: A4;
          }
        }
      `}</style>
    </div>
  );
};

export default DirectHindiReport;
