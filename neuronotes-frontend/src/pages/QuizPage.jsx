import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

export default function QuizPage() {
  const { id } = useParams();
  const [quiz, setQuiz] = useState([]);
  const [loading, setLoading] = useState(true);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const res = await axios.get(`/api/lectures/${id}/quiz`);
        setQuiz(res.data.quiz || []);
      } catch (err) {
        setError("Could not load quiz.");
      } finally {
        setLoading(false);
      }
    };
    fetchQuiz();
  }, [id]);

  const handleAnswer = (qid, option) => {
    setAnswers((prev) => ({ ...prev, [qid]: option }));
  };

  const handleSubmit = () => {
    let correct = 0;
    quiz.forEach((q) => {
      if (answers[q._id] === q.correct) correct++;
    });
    setScore(correct);
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
        Loading quiz...
      </div>
    );

  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 text-red-400">
        {error}
      </div>
    );

  return (
    <div className="min-h-screen w-screen bg-gradient-to-br from-gray-900 via-blue-900 to-black p-8 text-white">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Quiz</h1>
        <Link to={`/lecture/${id}`} className="text-blue-400 hover:underline">
          ← Back to Lecture
        </Link>
      </div>

      {score !== null ? (
        <div className="bg-gray-800 p-6 rounded-xl shadow-lg text-center">
          <h2 className="text-2xl font-bold mb-2">Your Score</h2>
          <p className="text-4xl font-extrabold text-blue-400 mb-4">
            {score} / {quiz.length}
          </p>
          <button
            onClick={() => {
              setScore(null);
              setAnswers({});
            }}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium"
          >
            Retake Quiz
          </button>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit();
          }}
          className="space-y-6"
        >
          {quiz.map((q, idx) => (
            <div
              key={q._id}
              className="bg-gray-800 p-6 rounded-xl shadow-lg"
            >
              <h2 className="text-lg font-semibold mb-4">
                {idx + 1}. {q.question}
              </h2>

              <div className="space-y-3">
                {q.options.map((opt, i) => (
                  <label
                    key={i}
                    className="flex items-center gap-3 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name={q._id}
                      value={opt}
                      checked={answers[q._id] === opt}
                      onChange={() => handleAnswer(q._id, opt)}
                      className="accent-blue-500"
                    />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}

          <div className="flex justify-center">
            <button
              type="submit"
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium"
            >
              Submit Quiz
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
