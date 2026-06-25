"use client";

import { useParams } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import { api } from "../../../lib/api";

import {
  Box,
  TextField,
  Button,
  Paper,
  Typography,
  CircularProgress,
  Chip,
} from "@mui/material";

type Msg = {
  role: "user" | "ai";
  text: string;
};

const suggestions = [
  "Summarize this course",
  "Explain this lesson simply",
  "Give me practice questions",
  "What should I learn next?",
];

export default function AITutorV2() {
  const params = useParams();

  // ✅ FIX: safe courseId handling
  const courseId = Array.isArray(params?.courseId)
    ? params.courseId[0]
    : params?.courseId;

  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>([]);
  const [loading, setLoading] = useState(false);

  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const send = async () => {
    if (!input.trim() || loading) return;

    const messageText = input;

    // add user message instantly
    setMessages((prev) => [...prev, { role: "user", text: messageText }]);

    setInput("");
    setLoading(true);

    // ✅ validate courseId
    if (!courseId) {
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text: "❌ Course ID missing from URL. Please open from a course page.",
        },
      ]);
      setLoading(false);
      return;
    }

    try {
      const res = await api.post("/ai-tutor/v2", {
        courseId,
        message: messageText,
      });

      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text: res.data.response,
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text: "❌ Something went wrong. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSuggestionClick = (text: string) => {
    setInput(text);
  };

  return (
    <Box sx={{ maxWidth: 900, mx: "auto", mt: 4 }}>
      {/* Header */}
      <Typography variant="h4">AI Tutor 📘</Typography>

      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
        Ask anything about this course and get instant AI explanations.
      </Typography>

      {/* Suggestions */}
      {messages.length === 0 && (
        <Box sx={{ mt: 3 }}>
          <Typography variant="subtitle2" sx={{ mb: 1 }}>
            Try asking:
          </Typography>

          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
            {suggestions.map((s) => (
              <Chip
                key={s}
                label={s}
                clickable
                onClick={() => handleSuggestionClick(s)}
              />
            ))}
          </Box>
        </Box>
      )}

      {/* Chat Box */}
      <Paper
        elevation={3}
        sx={{
          height: 520,
          overflowY: "auto",
          p: 2,
          mt: 2,
          borderRadius: 3,
          backgroundColor: "#fafafa",
        }}
      >
        {messages.map((m, i) => (
          <Box
            key={i}
            sx={{
              display: "flex",
              justifyContent: m.role === "user" ? "flex-end" : "flex-start",
              mb: 2,
            }}
          >
            <Box
              sx={{
                p: 2,
                borderRadius: 3,
                maxWidth: "75%",
                backgroundColor: m.role === "user" ? "primary.main" : "white",
                color: m.role === "user" ? "white" : "text.primary",
                boxShadow: 1,
              }}
            >
              {m.role === "user" ? (
                <Typography sx={{ whiteSpace: "pre-wrap" }}>
                  {m.text}
                </Typography>
              ) : (
                <ReactMarkdown>{m.text}</ReactMarkdown>
              )}
            </Box>
          </Box>
        ))}

        {/* Loading */}
        {loading && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <CircularProgress size={18} />
            <Typography variant="body2">AI is thinking...</Typography>
          </Box>
        )}

        <div ref={bottomRef} />
      </Paper>

      {/* Input */}
      <Box sx={{ display: "flex", gap: 1, mt: 2 }}>
        <TextField
          fullWidth
          value={input}
          placeholder="Ask about this course..."
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !loading) {
              send();
            }
          }}
        />

        <Button variant="contained" onClick={send} disabled={loading}>
          Ask
        </Button>
      </Box>
    </Box>
  );
}
