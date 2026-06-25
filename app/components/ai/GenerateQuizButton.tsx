"use client";

import { useState } from "react";
import {
  Box,
  Button,
  Modal,
  Typography,
  TextField,
  MenuItem,
  CircularProgress,
  Paper,
} from "@mui/material";

import { api } from "../../lib/api";

type Props = {
  lessonId: string;
};

export default function GenerateQuizButton({ lessonId }: Props) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [quiz, setQuiz] = useState<any>(null);

  const [form, setForm] = useState({
    difficulty: "medium",
    questionCount: 5,
  });

  const generate = async () => {
    setLoading(true);
    setQuiz(null);

    try {
      const res = await api.post("/ai-quiz/generate", {
        lessonId,
        difficulty: form.difficulty,
        questionCount: form.questionCount,
      });

      setQuiz(res.data);
    } catch (err) {
      alert("Failed to generate quiz");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Trigger Button */}
      <Button variant="contained" onClick={() => setOpen(true)} sx={{ mt: 2 }}>
        🤖 Generate Quiz with AI
      </Button>

      {/* Modal */}
      <Modal open={open} onClose={() => setOpen(false)}>
        <Paper
          sx={{
            width: 600,
            mx: "auto",
            mt: "10vh",
            p: 3,
            borderRadius: 2,
          }}
        >
          <Typography variant="h6">AI Quiz Generator</Typography>

          {/* Settings */}
          <Box sx={{ mt: 2 }}>
            <TextField
              select
              fullWidth
              label="Difficulty"
              value={form.difficulty}
              onChange={(e) =>
                setForm({
                  ...form,
                  difficulty: e.target.value,
                })
              }
              sx={{ mb: 2 }}
            >
              <MenuItem value="easy">Easy</MenuItem>
              <MenuItem value="medium">Medium</MenuItem>
              <MenuItem value="hard">Hard</MenuItem>
            </TextField>

            <TextField
              type="number"
              fullWidth
              label="Number of Questions"
              value={form.questionCount}
              onChange={(e) =>
                setForm({
                  ...form,
                  questionCount: Number(e.target.value),
                })
              }
            />
          </Box>

          {/* Actions */}
          <Box sx={{ mt: 3, display: "flex", gap: 1 }}>
            <Button variant="outlined" onClick={() => setOpen(false)}>
              Cancel
            </Button>

            <Button variant="contained" onClick={generate} disabled={loading}>
              Generate
            </Button>
          </Box>

          {/* Loading */}
          {loading && (
            <Box sx={{ mt: 2, display: "flex", gap: 1 }}>
              <CircularProgress size={18} />
              <Typography>Generating quiz...</Typography>
            </Box>
          )}

          {/* Preview */}
          {quiz && (
            <Box sx={{ mt: 3 }}>
              <Typography variant="subtitle1">Preview Quiz</Typography>

              {quiz.questions?.map((q: any, i: number) => (
                <Paper
                  key={i}
                  sx={{
                    p: 2,
                    mt: 1,
                    background: "#f5f5f5",
                  }}
                >
                  <Typography sx={{ fontWeight: 600 }}>
                    {i + 1}. {q.text}
                  </Typography>

                  <ul>
                    {q.options.map((opt: string, idx: number) => (
                      <li key={idx}>{opt}</li>
                    ))}
                  </ul>

                  <Typography sx={{ color: "success.main", fontSize: 14 }}>
                    Correct: {q.answer}
                  </Typography>
                </Paper>
              ))}
            </Box>
          )}
        </Paper>
      </Modal>
    </>
  );
}
