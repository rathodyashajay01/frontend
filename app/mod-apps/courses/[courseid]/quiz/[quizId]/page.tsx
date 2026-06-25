"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  Box,
  Typography,
  Button,
  Radio,
  RadioGroup,
  FormControlLabel,
  Paper,
  CircularProgress,
} from "@mui/material";
import { api } from "../../../../../lib/api";

export default function QuizPage() {
  const { quizId } = useParams();
  const router = useRouter();

  const [quiz, setQuiz] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [score, setScore] = useState<number | null>(null);

  // ⏱ TIMER
  const [timeLeft, setTimeLeft] = useState(300); // 5 min default

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const res = await api.get(`/quiz/${quizId}`);
        setQuiz(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchQuiz();
  }, [quizId]);

  // TIMER LOGIC
  useEffect(() => {
    if (timeLeft <= 0) {
      submitQuiz();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleAnswer = (value: string) => {
    setAnswers({
      ...answers,
      [current]: value,
    });
  };

  const next = () => {
    if (current < quiz.questions.length - 1) {
      setCurrent(current + 1);
    }
  };

  const prev = () => {
    if (current > 0) {
      setCurrent(current - 1);
    }
  };

  const submitQuiz = async () => {
    let correct = 0;

    quiz.questions.forEach((q: any, index: number) => {
      if (answers[index] === q.answer) {
        correct++;
      }
    });

    const finalScore = Math.round((correct / quiz.questions.length) * 100);

    setScore(finalScore);

    await api.post("/progress/quiz-submit", {
      quizId,
      score: finalScore,
      answers,
    });
  };

  if (loading) {
    return <CircularProgress />;
  }

  if (!quiz) {
    return <Typography>Quiz not found</Typography>;
  }

  // RESULT SCREEN
  if (score !== null) {
    return (
      <Box sx={{ textAlign: "center", mt: 5 }}>
        <Typography variant="h4">Quiz Completed 🎉</Typography>

        <Typography variant="h2" sx={{ mt: 2 }}>
          {score}%
        </Typography>

        <Button
          sx={{ mt: 3 }}
          variant="contained"
          onClick={() => router.push("/dashboard")}
        >
          Go to Dashboard
        </Button>
      </Box>
    );
  }

  const q = quiz.questions[current];

  return (
    <Box sx={{ maxWidth: 700, mx: "auto", mt: 4 }}>
      {/* HEADER */}
      <Typography variant="h5">{quiz.title}</Typography>

      <Typography sx={{ mb: 2 }}>Time Left: {timeLeft}s</Typography>

      {/* QUESTION */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6">
          Q{current + 1}. {q.text}
        </Typography>

        <RadioGroup
          value={answers[current] || ""}
          onChange={(e) => handleAnswer(e.target.value)}
        >
          {q.options.map((opt: string, i: number) => (
            <FormControlLabel
              key={i}
              value={opt}
              control={<Radio />}
              label={opt}
            />
          ))}
        </RadioGroup>
      </Paper>

      {/* NAVIGATION */}
      <Box sx={{ mt: 2, display: "flex", gap: 2 }}>
        <Button variant="outlined" onClick={prev} disabled={current === 0}>
          Previous
        </Button>

        {current < quiz.questions.length - 1 ? (
          <Button variant="contained" onClick={next}>
            Next
          </Button>
        ) : (
          <Button variant="contained" color="success" onClick={submitQuiz}>
            Submit
          </Button>
        )}
      </Box>
    </Box>
  );
}
