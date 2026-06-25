"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { api } from "../../../lib/api";
import {
  Card,
  CardContent,
  Typography,
  RadioGroup,
  FormControlLabel,
  Radio,
  Button,
  Stack,
  CircularProgress,
} from "@mui/material";

export default function QuizPage() {
  const router = useRouter();
  const { quizId, courseId } = useParams();

  const [quiz, setQuiz] = useState<any>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // ---------------- FETCH QUIZ ----------------
  useEffect(() => {
    if (!quizId) return;

    const fetchQuiz = async () => {
      try {
        const res = await api.get(`/quizzes/${quizId}`);
        setQuiz(res.data);
      } catch (err) {
        console.error("Failed to load quiz", err);
      } finally {
        setLoading(false);
      }
    };

    fetchQuiz();
  }, [quizId]);

  // ---------------- HANDLE ANSWERS ----------------
  const handleSelect = (questionId: string, value: string) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };

  // ---------------- SUBMIT QUIZ ----------------
  const submitQuiz = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user") || "{}");

      const res = await api.post(`/submission/${quizId}`, {
        userId: user.id,
        answers,
      });

      setResult(res.data);
    } catch (err) {
      console.error("Quiz submission failed", err);
    }
  };

  // ---------------- LOADING ----------------
  if (loading) {
    return (
      <Stack sx={{ alignItems: "center", mt: 5 }}>
        <CircularProgress />
      </Stack>
    );
  }

  if (!quiz) return <div>Quiz not found</div>;

  // ---------------- RESULT SCREEN ----------------
  if (result) {
    return (
      <Card sx={{ m: 3, p: 3 }}>
        <CardContent>
          <Typography variant="h4">Quiz Result</Typography>

          <Typography sx={{ mt: 2 }}>Score: {result.score}%</Typography>

          <Typography>
            Correct: {result.correct} / {result.total}
          </Typography>

          <Typography
            sx={{
              mt: 2,
              color: result.passed ? "green" : "red",
              fontWeight: "bold",
            }}
          >
            {result.passed ? "PASSED 🎉" : "FAILED ❌"}
          </Typography>

          {/* 🔥 REVIEW BUTTON */}
          <Button
            variant="outlined"
            sx={{ mt: 3 }}
            onClick={() =>
              router.push(`/courses/${courseId}/quiz/${quizId}/review`)
            }
          >
            View Review
          </Button>
        </CardContent>
      </Card>
    );
  }

  // ---------------- QUIZ UI ----------------
  return (
    <div style={{ padding: 20 }}>
      <Typography variant="h4">{quiz.title}</Typography>

      {quiz.questions?.map((q: any) => (
        <Card key={q.id} sx={{ mt: 2, p: 2 }}>
          <CardContent>
            <Typography variant="h6">{q.text}</Typography>

            <RadioGroup onChange={(e) => handleSelect(q.id, e.target.value)}>
              {q.options.map((opt: string, i: number) => (
                <FormControlLabel
                  key={i}
                  value={opt}
                  control={<Radio />}
                  label={opt}
                />
              ))}
            </RadioGroup>
          </CardContent>
        </Card>
      ))}

      <Button variant="contained" sx={{ mt: 3 }} onClick={submitQuiz}>
        Submit Quiz
      </Button>
    </div>
  );
}
