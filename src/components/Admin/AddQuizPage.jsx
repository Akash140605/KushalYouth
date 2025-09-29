import React, { useState } from "react";
import axios from "axios";

const AddQuiz = () => {
  const [title, setTitle] = useState("");
  const [questions, setQuestions] = useState([
    { questionText: "", options: ["", "", "", ""], correctAnswer: "" },
  ]);

  // handle quiz title change
  const handleTitleChange = (e) => {
    setTitle(e.target.value);
  };

  // handle question text change
  const handleQuestionChange = (index, value) => {
    const newQuestions = [...questions];
    newQuestions[index].questionText = value;
    setQuestions(newQuestions);
  };

  // handle option change
  const handleOptionChange = (qIndex, oIndex, value) => {
    const newQuestions = [...questions];
    newQuestions[qIndex].options[oIndex] = value;
    setQuestions(newQuestions);
  };

  // handle correct answer change
  const handleCorrectAnswerChange = (index, value) => {
    const newQuestions = [...questions];
    newQuestions[index].correctAnswer = value;
    setQuestions(newQuestions);
  };

  // add new question
  const addQuestion = () => {
    setQuestions([
      ...questions,
      { questionText: "", options: ["", "", "", ""], correctAnswer: "" },
    ]);
  };

  // submit quiz
  const handleSubmit = async (e) => {
    e.preventDefault();
    const quizData = { title, questions };

    try {
      const res = await axios.post("http://kushal-backend-y-production.up.railway.app/api/v1/admin/addquiz", quizData);
      alert("✅ Quiz Created Successfully!");
      console.log(res.data);
    } catch (err) {
      console.error("❌ Error creating quiz:", err);
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-md mt-8">
      <h2 className="text-2xl font-bold mb-4">➕ Add New Quiz</h2>

      {/* Quiz Title */}
      <input
        type="text"
        placeholder="Enter Quiz Title"
        value={title}
        onChange={handleTitleChange}
        className="w-full p-2 border rounded mb-4"
      />

      {questions.map((q, qIndex) => (
        <div key={qIndex} className="mb-6 border p-4 rounded-lg">
          <h3 className="font-semibold mb-2">Question {qIndex + 1}</h3>
          <input
            type="text"
            placeholder="Enter question"
            value={q.questionText}
            onChange={(e) => handleQuestionChange(qIndex, e.target.value)}
            className="w-full p-2 border rounded mb-3"
          />

          {q.options.map((opt, oIndex) => (
            <input
              key={oIndex}
              type="text"
              placeholder={`Option ${oIndex + 1}`}
              value={opt}
              onChange={(e) =>
                handleOptionChange(qIndex, oIndex, e.target.value)
              }
              className="w-full p-2 border rounded mb-2"
            />
          ))}

          <input
            type="text"
            placeholder="Correct Answer"
            value={q.correctAnswer}
            onChange={(e) => handleCorrectAnswerChange(qIndex, e.target.value)}
            className="w-full p-2 border rounded mt-2"
          />
        </div>
      ))}

      <button
        type="button"
        onClick={addQuestion}
        className="bg-blue-500 text-white px-4 py-2 rounded-lg mr-3"
      >
        ➕ Add Question
      </button>

      <button
        type="submit"
        onClick={handleSubmit}
        className="bg-green-500 text-white px-4 py-2 rounded-lg"
      >
        ✅ Save Quiz
      </button>
    </div>
  );
};

export default AddQuiz;
