// quizSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  quiz: null,
  loading: true,
  currentQuestion: 0,
  selectedOption: null,
  userAnswers: [],
  skippedQuestions: [],
  showResult: false,
  timeLeft: 300, // 5 min
};

const quizSlice = createSlice({
  name: "quizDetail",
  initialState,
  reducers: {
    setQuiz: (state, action) => {
      state.quiz = action.payload;
      state.loading = false;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setCurrentQuestion: (state, action) => {
      state.currentQuestion = action.payload;
    },
    setSelectedOption: (state, action) => {
      state.selectedOption = action.payload;
    },
    addAnswer: (state, action) => {
      const { qid, selected, correct } = action.payload;
      const isCorrect = selected === correct;
      state.userAnswers = [
        ...state.userAnswers.filter((a) => a.qid !== qid),
        { qid, selected, correct, isCorrect },
      ];
      state.skippedQuestions = state.skippedQuestions.filter(
        (id) => id !== qid
      );
    },
    skipQuestion: (state, action) => {
      if (!state.skippedQuestions.includes(action.payload)) {
        state.skippedQuestions.push(action.payload);
      }
    },
    setShowResult: (state, action) => {
      state.showResult = action.payload;
    },
    tickTimer: (state) => {
      if (!state.showResult && state.timeLeft > 0) {
        state.timeLeft -= 1;
      }
      if (state.timeLeft <= 0) {
        state.showResult = true;
      }
    },
    resetQuiz: (state) => {
      return initialState;
    },
  },
});

export const {
  setQuiz,
  setLoading,
  setCurrentQuestion,
  setSelectedOption,
  addAnswer,
  skipQuestion,
  setShowResult,
  tickTimer,
  resetQuiz,
} = quizSlice.actions;

export default quizSlice.reducer;
