import React, { useEffect, useMemo, useRef, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import axios from "axios";
import clsx from "clsx";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
} from "chart.js";
import { Pie, Bar } from "react-chartjs-2";
import Certificate from "../Quiz/Certificate";
import { QRCodeCanvas } from "qrcode.react";
import {
  Home,
  Printer,
  Share2,
  RefreshCw,
  Trophy,
  TimerReset,
  Info,
  BarChart3,
  PieChart,
  ShieldCheck,
} from "lucide-react";
import { mockPapers } from "../../data/mockPaper";

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

const API_BASE = "https://kushal-backend-y.onrender.com/api/v1/quiz";
const SKELETON_BLOCK = "animate-pulse bg-gray-200 dark:bg-gray-700 rounded-lg";

const formatTime = (seconds) => {
  if (!seconds || seconds <= 0) return "N/A";
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}m ${secs < 10 ? "0" : ""}${secs}s`;
};

const clamp = (n, min = 0, max = 100) => Math.max(min, Math.min(max, n));

const computeBadges = (score, total, timeTaken) => {
  const pct = total ? (score / total) * 100 : 0;
  const list = [];
  if (pct === 100) list.push({ name: "Perfect Score", icon: "🏆", tone: "gold" });
  else if (pct >= 90) list.push({ name: "Elite", icon: "🥇", tone: "amber" });
  else if (pct >= 75) list.push({ name: "Pro", icon: "🥈", tone: "indigo" });
  else if (pct >= 50) list.push({ name: "Rising", icon: "🥉", tone: "teal" });
  else list.push({ name: "Keep Going", icon: "💪", tone: "gray" });

  if (timeTaken && total && timeTaken < total * 20) {
    list.push({ name: "Swift Solver", icon: "⚡", tone: "green" });
  }
  return list;
};

const QuizReportCard = () => {
  const { quizId } = useParams();
  const navigate = useNavigate();
  const certRef = useRef();

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [phase, setPhase] = useState("loading");
  const [errMsg, setErrMsg] = useState("");
  const [attempts, setAttempts] = useState(0);

  const quizMeta = mockPapers.find((q) => q.courseId === parseInt(quizId)) || { title: "Unknown Quiz", totalMarks: 25 };

  const fetchResult = useCallback(async () => {
    setLoading(true);
    setPhase("loading");
    setErrMsg("");
    try {
      const res = await axios.get(`${API_BASE}/${quizId}`, { withCredentials: true });
      if (res.data?.success) {
        const allResults = res.data.results || [];
        const currentUser = res.data.currentUser;
        const myResult = allResults.find((r) => r.email === currentUser?.email);

        if (myResult) {
          const payload = {
            score: myResult.score ?? 0,
            totalQuestions: quizMeta.totalMarks,
            correctAnswers: myResult.correctAnswers ?? myResult.score ?? 0,
            name: myResult.name || "Participant",
            email: myResult.email || "N/A",
            userId: myResult._id || "N/A",
            timeTaken: myResult.timeTaken,
            quizTitle: quizMeta.title,
            date: new Date().toLocaleDateString(),
            verifyUrl: `${window.location.origin}/verify/${quizId}/${myResult._id ?? "id"}`,
          };
          setResult(payload);
          setPhase("ready");
        } else {
          setErrMsg("Your quiz result was not found.");
          setPhase("error");
        }
      } else {
        setErrMsg("Server responded without success.");
        setPhase("error");
      }
    } catch (e) {
      console.error(e);
      setErrMsg(e?.message || "Network error while fetching result.");
      setPhase("error");
    } finally {
      setLoading(false);
    }
  }, [quizId, quizMeta]);

  useEffect(() => {
    fetchResult();
  }, [fetchResult]);

  const handleRetry = () => {
    const next = attempts + 1;
    setAttempts(next);
    const wait = Math.min(2000 * next, 6000);
    setPhase("loading");
    setTimeout(fetchResult, wait);
  };

  const printPage = () => window.print();

  const copyShareLink = () => {
    const url = result?.verifyUrl || window.location.href;
    navigator.clipboard.writeText(url).then(
      () => alert("✅ Link copied to clipboard!"),
      () => alert("❌ Copy failed. Try manually.")
    );
  };

  const pctCorrect = useMemo(() => (result ? clamp((result.correctAnswers / result.totalQuestions) * 100) : 0), [result]);
  const badges = useMemo(() => (result ? computeBadges(result.correctAnswers, result.totalQuestions, result.timeTaken) : []), [result]);

  const pieData = useMemo(() => {
    if (!result) return null;
    return {
      labels: ["Correct", "Incorrect"],
      datasets: [
        {
          label: "Quiz Performance",
          data: [result.correctAnswers, result.totalQuestions - result.correctAnswers],
          backgroundColor: ["#22c55e", "#ef4444"],
          borderColor: ["#15803d", "#b91c1c"],
          borderWidth: 2,
        },
      ],
    };
  }, [result]);

  const barData = useMemo(() => {
    if (!result) return null;
    return {
      labels: ["Correct", "Incorrect", "Total"],
      datasets: [
        {
          label: "Distribution",
          data: [result.correctAnswers, result.totalQuestions - result.correctAnswers, result.totalQuestions],
          backgroundColor: ["#22c55e", "#ef4444", "#6366f1"],
          borderWidth: 1,
        },
      ],
    };
  }, [result]);

  const chartOptions = useMemo(
    () => ({
      responsive: true,
      plugins: {
        legend: { position: "bottom", labels: { font: { size: 13 }, color: "#374151" } },
        tooltip: { enabled: true },
      },
      scales: { y: { beginAtZero: true, ticks: { precision: 0 } } },
    }),
    []
  );

  const Loader = () => (
    <div className="max-w-7xl mx-auto p-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className={clsx("p-6 rounded-2xl border border-gray-200 shadow-xl bg-white", SKELETON_BLOCK)} />
        <div className={clsx(SKELETON_BLOCK, "h-[650px]")} />
      </div>
    </div>
  );

  if (loading || phase === "loading") return <Loader />;
  if (phase === "error" || !result)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Info className="w-6 h-6 text-red-600" />
          <p>{errMsg}</p>
          <button onClick={handleRetry} className="px-4 py-2 bg-indigo-600 text-white rounded-lg flex items-center gap-2">
            <RefreshCw className="w-4 h-4" /> Retry
          </button>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen p-6 md:p-10 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-8 h-8 text-indigo-600" />
          <h1 className="text-2xl font-bold">{result.quizTitle}</h1>
        </div>
        <button onClick={() => navigate("/")} className="px-4 py-2 bg-indigo-600 text-white rounded-lg flex items-center gap-2">
          <Home className="w-4 h-4" /> Home
        </button>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="p-6 rounded-2xl shadow-xl bg-white border space-y-6">
          <div className="flex flex-col gap-2">
            <p>
              <b>{result.name}</b> ({result.email})
            </p>
          </div>

          <div className="flex gap-4 flex-wrap">
            <span className="bg-green-100 px-3 py-1 rounded-full flex items-center gap-1">
              <Trophy className="w-4 h-4" /> {result.score}/{result.totalQuestions}
            </span>
            <span className="bg-yellow-100 px-3 py-1 rounded-full flex items-center gap-1">
              <TimerReset className="w-4 h-4" /> {formatTime(result.timeTaken)}
            </span>
          </div>

          {badges.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2">
              {badges.map((b, i) => (
                <span key={i} className="px-2 py-1 rounded-lg bg-indigo-50 text-sm flex items-center gap-1">
                  {b.icon} {b.name}
                </span>
              ))}
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            <button onClick={printPage} className="px-4 py-2 bg-pink-600 text-white rounded-lg flex items-center gap-1">
              <Printer className="w-4 h-4" /> Print
            </button>
            <button onClick={copyShareLink} className="px-4 py-2 bg-gray-900 text-white rounded-lg flex items-center gap-1">
              <Share2 className="w-4 h-4" /> Copy Link
            </button>
          </div>

          <div>
            <p className="text-sm mb-2">Verify Certificate:</p>
            <QRCodeCanvas value={result.verifyUrl} size={96} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pieData && (
              <div className="p-4 border rounded-xl">
                <h3 className="font-semibold flex items-center gap-2 mb-2">
                  <PieChart className="w-4 h-4" /> Performance
                </h3>
                <Pie data={pieData} options={chartOptions} />
              </div>
            )}
            {barData && (
              <div className="p-4 border rounded-xl">
                <h3 className="font-semibold flex items-center gap-2 mb-2">
                  <BarChart3 className="w-4 h-4" /> Distribution
                </h3>
                <Bar data={barData} options={chartOptions} />
              </div>
            )}
          </div>
        </motion.div>

        <div ref={certRef} className="flex justify-center">
          <Certificate
            name={result.name}
            event={result.quizTitle}
            date={result.date}
            organization="Kushal Youth"
            serial={`KY-${quizId}-${(result.userId || "ID").slice(-6).toUpperCase()}`}
            qrValue={result.verifyUrl}
          />
        </div>
      </div>
    </div>
  );
};

export default QuizReportCard;
