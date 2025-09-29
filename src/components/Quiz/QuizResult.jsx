import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { mockPapers } from "../../data/mockPaper";
import { Crown } from "lucide-react"; // 👑 Optional crown icon for #1

const QuizResult = () => {
  const { quizId } = useParams();
  const navigate = useNavigate();

  const [result, setResult] = useState(null);
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [timer, setTimer] = useState(5);
  const [isVerified, setIsVerified] = useState(false);

  // 🕒 Format time
  const formatTime = (seconds) => {
    if (!seconds || seconds <= 0) return "N/A";
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs < 10 ? "0" : ""}${secs}s`;
  };

  // ✅ Verify User
  useEffect(() => {
    const verifyUser = async () => {
      try {
        const res = await axios.get(
          "https://kushal-backend-y-sand.vercel.app/api/v1/user/verify",
          { withCredentials: true }
        );
        if (res.data.success) {
          setIsVerified(true);
        } else {
          navigate("/login");
        }
      } catch {
        navigate("/login");
      }
    };
    verifyUser();
  }, [navigate]);

  // ⏳ Countdown
  useEffect(() => {
    if (loading && timer > 0) {
      const countdown = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(countdown);
    }
  }, [loading, timer]);

  // 🎯 Fetch leaderboard + user result
  useEffect(() => {
    if (timer === 0 && isVerified) {
      const fetchResults = async () => {
        try {
          const res = await axios.get(
            `https://kushal-backend-y-production.up.railway.app/api/v1/quiz/${quizId}`,
            { withCredentials: true }
          );

          if (res.data.success) {
            let allResults = res.data.results || [];
            const currentUser = res.data.currentUser;

            // ✅ Sort by score desc, then timeTaken asc
            allResults = allResults.sort((a, b) => {
              if (b.score !== a.score) return b.score - a.score;
              return (a.timeTaken || Infinity) - (b.timeTaken || Infinity);
            });

            // ✅ Assign ranks
            const rankedResults = allResults.map((r, idx) => ({
              ...r,
              rank: idx + 1,
            }));

            // ✅ Current user result
            const myResult = rankedResults.find(
              (r) => r.email === currentUser?.email
            );

            if (myResult) {
              const quizData = mockPapers.find(
                (q) => q.courseId === Number(quizId)
              );
              const totalQ = quizData ? quizData.questions.length : 0;

              setResult({
                score: myResult.score,
                totalQuestions: totalQ,
                correctAnswers: myResult.correctAnswers || myResult.score,
                name: myResult.name,
                email: myResult.email,
                rank: myResult.rank,
                timeTaken: myResult.timeTaken,
              });
            }

            setLeaderboard(rankedResults);
          }
        } catch (err) {
          console.error("Error fetching quiz results:", err);
        } finally {
          setLoading(false);
        }
      };
      fetchResults();
    }
  }, [timer, quizId, isVerified]);

  // ✅ Loading UI
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-indigo-100 via-blue-200 to-indigo-300 text-center px-6">
        <motion.h1
          className="text-3xl sm:text-4xl font-extrabold text-indigo-900 mb-4"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          Fetching Your Quiz Result...
        </motion.h1>

        <p className="text-base sm:text-lg text-gray-700 max-w-xl mx-auto mb-6">
          Hang tight! We are preparing your{" "}
          <span className="font-semibold text-indigo-700">
            score & leaderboard
          </span>
          .
        </p>

        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="bg-white px-6 py-3 rounded-xl shadow-md border border-indigo-200"
        >
          <p className="text-lg sm:text-xl font-semibold text-gray-800">
            ⏳ Please wait{" "}
            <span className="text-red-500 text-2xl">{timer}</span> seconds
          </p>
        </motion.div>
      </div>
    );
  }

  if (!isVerified) return null;

  // 🥇🥈🥉 Medal icons
  const getRankIcon = (rank) => {
    if (rank === 1) return <span>🥇</span>;
    if (rank === 2) return <span>🥈</span>;
    if (rank === 3) return <span>🥉</span>;
    return rank;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="max-w-4xl mx-auto bg-gradient-to-br from-white to-indigo-50 p-6 sm:p-10 rounded-3xl shadow-2xl mt-6 sm:mt-10"
    >
      <h2 className="text-3xl sm:text-4xl font-extrabold mb-8 text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">
        Your Quiz Result
      </h2>

      {result && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center bg-gradient-to-r from-green-200 to-green-300 p-6 rounded-2xl shadow-lg border border-green-300"
        >
          <p className="text-xl sm:text-2xl font-semibold text-gray-800">
            <strong>Your Score:</strong>{" "}
            <span className="text-purple-700 text-3xl">{result.score}</span> /{" "}
            {result.totalQuestions}
          </p>
          <p className="text-green-800 font-bold mt-3 text-lg sm:text-xl">
            ✅ Correct Answers: {result.correctAnswers}
          </p>
          <p className="text-gray-700 font-medium mt-2">
            👤 {result.name} ({result.email})
          </p>
          <p className="text-yellow-600 font-bold mt-3 text-xl flex items-center justify-center gap-2">
            ⭐ Rank: {getRankIcon(result.rank)}{" "}
            {result.rank === 1 && <Crown className="text-yellow-500 w-6 h-6" />}
          </p>
          <p className="text-indigo-700 font-semibold mt-3">
            ⏱️ Time Taken: {formatTime(result.timeTaken)}
          </p>
        </motion.div>
      )}

      <h3 className="text-2xl sm:text-3xl font-bold mb-6 text-center text-indigo-700">
        🏆 Leaderboard
      </h3>

      {/* ✅ Desktop Table View */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full border-collapse text-center shadow-lg rounded-lg overflow-hidden">
          <thead>
            <tr className="bg-indigo-100 text-gray-800 text-lg">
              <th className="border p-3">Rank</th>
              <th className="border p-3">Name</th>
              <th className="border p-3">Email</th>
              <th className="border p-3">Score</th>
              <th className="border p-3">Time Taken</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence>
              {leaderboard.map((p, index) => (
                <motion.tr
                  key={p.email}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className={`transition-all duration-300 ${
                    p.email === result?.email
                      ? "bg-yellow-100 font-bold"
                      : "hover:bg-indigo-50"
                  }`}
                >
                  <td className="border p-3">{getRankIcon(p.rank)}</td>
                  <td className="border p-3">{p.name}</td>
                  <td className="border p-3">{p.email}</td>
                  <td className="border p-3">{p.score}</td>
                  <td className="border p-3">{formatTime(p.timeTaken)}</td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      {/* ✅ Mobile Card View */}
      <div className="sm:hidden space-y-4 mt-4">
        {leaderboard.map((p, index) => (
          <motion.div
            key={p.email}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className={`p-4 rounded-xl shadow-md border transform transition hover:scale-105 ${
              p.email === result?.email
                ? "bg-yellow-100 border-yellow-300"
                : "bg-white border-gray-200"
            }`}
          >
            <p className="text-sm font-semibold text-gray-700">
              Rank:{" "}
              <span className="text-indigo-600 font-bold">
                {getRankIcon(p.rank)}
              </span>
            </p>
            <p className="text-lg font-bold">{p.name}</p>
            <p className="text-sm text-gray-600">{p.email}</p>
            <p className="text-sm mt-1">
              Score:{" "}
              <span className="font-semibold text-purple-600">{p.score}</span>
            </p>
            <p className="text-sm mt-1 text-indigo-700">
              ⏱️ Time: {formatTime(p.timeTaken)}
            </p>
          </motion.div>
        ))}
      </div>

      {/* ✅ Back to Home Button */}
      <div className="flex justify-center mt-10">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/")}
          className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-lg font-semibold rounded-xl shadow-md hover:shadow-lg transition-all"
        >
          🏠 Back to Home
        </motion.button>
      </div>
    </motion.div>
  );
};

export default QuizResult;
