"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import {
  Box,
  Typography,
  Paper,
  Chip,
  CircularProgress,
  Button,
} from "@mui/material";
import { api } from "../../../../../../lib/api";

export default function QuizReviewPage() {
  const { quizId } = useParams();

  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const [aiExplanations, setAiExplanations] = useState<any[]>([]);
  const [loadingAI, setLoadingAI] = useState(false);

  // ---------------- FETCH QUIZ REVIEW ----------------
  useEffect(() => {
    const fetchReview = async () => {
      try {
        const res = await api.get(`/quiz/quiz-review?quizId=${quizId}`);
        setData(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (quizId) fetchReview();
  }, [quizId]);

  // ---------------- LOADING ----------------
  if (loading) return <CircularProgress />;
  if (!data) return <Typography>No review found</Typography>;

  const { quiz, submission } = data;
  const answers = submission?.answers || {};
  const score = submission?.score || 0;

  // ---------------- AI EXPLANATIONS ----------------
  const handleExplain = async () => {
    setLoadingAI(true);

    try {
      const res = await api.post("/ai-quiz/quiz-explain", {
        quizId,
        answers,
      });

      setAiExplanations(res.data.explanations || []);
    } catch (err) {
      console.error(err);
    }

    setLoadingAI(false);
  };

  return (
    <Box sx={{ maxWidth: 850, mx: "auto", mt: 4, p: 2 }}>
      {/* HEADER */}
      <Typography sx={{ variant: "h4", fontWeight: 700 }}>
        Quiz Review 📊
      </Typography>

      <Typography sx={{ mt: 1, mb: 3 }}>
        Score: <b>{score}%</b>
      </Typography>

      {/* QUESTIONS */}
      {quiz?.questions?.map((q: any, index: number) => {
        const userAnswer = answers[q.id];
        const isCorrect = userAnswer === q.answer;

        return (
          <Paper
            key={q.id}
            sx={{
              p: 2,
              mb: 2,
              borderLeft: `6px solid ${isCorrect ? "#2e7d32" : "#d32f2f"}`,
            }}
          >
            {/* Question */}
            <Typography variant="h6">
              Q{index + 1}. {q.text}
            </Typography>

            {/* Options */}
            <Box sx={{ mt: 1 }}>
              {q.options?.map((opt: string, i: number) => (
                <Typography key={i}>• {opt}</Typography>
              ))}
            </Box>

            {/* USER ANSWER */}
            <Box sx={{ mt: 2 }}>
              <Chip
                label={`Your Answer: ${userAnswer || "Not Answered"}`}
                color={isCorrect ? "success" : "error"}
              />
            </Box>

            {/* CORRECT ANSWER */}
            <Box sx={{ mt: 1 }}>
              <Chip label={`Correct Answer: ${q.answer}`} color="success" />
            </Box>

            {/* TEACHER EXPLANATION */}
            <Typography sx={{ mt: 2, color: "gray" }}>
              🧠 {q.explanation}
            </Typography>
          </Paper>
        );
      })}

      {/* AI BUTTON */}
      <Box sx={{ mt: 4, textAlign: "center" }}>
        <Button
          variant="contained"
          color="secondary"
          onClick={handleExplain}
          disabled={loadingAI}
        >
          {loadingAI ? "Analyzing Mistakes..." : "Explain My Mistakes 🤖"}
        </Button>
      </Box>

      {/* AI EXPLANATIONS SECTION */}
      {aiExplanations.length > 0 && (
        <Box sx={{ mt: 5 }}>
          <Typography sx={{ variant: "h5", fontWeight: 600 }}>
            AI Explanations 🧠
          </Typography>

          {aiExplanations.map((item, i) => (
            <Paper key={i} sx={{ p: 2, mt: 2 }}>
              <Typography sx={{ fontWeight: 600 }}>{item.question}</Typography>

              <Typography sx={{ mt: 1, color: "gray" }}>
                🤖 {item.explanation}
              </Typography>
            </Paper>
          ))}
        </Box>
      )}
    </Box>
  );
}
