"use client";

import { useEffect, useRef, useState } from "react";
import { api } from "../../lib/api";
import {
  Box,
  TextField,
  Button,
  Paper,
  Typography,
  Stack,
  CircularProgress,
} from "@mui/material";

type Message = {
  role: "user" | "ai";
  text: string;
};

export default function AIChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const bottomRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const text = input;

    setMessages((prev) => [...prev, { role: "user", text }]);

    const user = JSON.parse(localStorage.getItem("user") || "{}");

    setInput("");
    setLoading(true);

    try {
      const res = await api.post("/ai-chat", {
        message: text,
        userId: user.id,
      });

      setMessages((prev) => [...prev, { role: "ai", text: res.data.response }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: "Error getting response ❌" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2,

        // 🎓 AI-LMS DARK BACKGROUND (hard-coded)
        background: "#0A0F1E",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* glowing background shapes */}
      <Box
        sx={{
          position: "absolute",
          width: 350,
          height: 350,
          borderRadius: "50%",
          background: "#4F46E5",
          filter: "blur(120px)",
          top: "-80px",
          left: "-80px",
          opacity: 0.35,
        }}
      />

      <Box
        sx={{
          position: "absolute",
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: "#22C55E",
          filter: "blur(120px)",
          bottom: "-100px",
          right: "-100px",
          opacity: 0.25,
        }}
      />

      <Box sx={{ maxWidth: 800, width: "100%", position: "relative" }}>
        {/* HEADER */}
        <Box sx={{ textAlign: "center", mb: 2 }}>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 800,
              color: "#FFFFFF",
              letterSpacing: 1,
            }}
          >
            AI-LMS Assistant 🎓
          </Typography>

          <Typography sx={{ color: "#94A3B8", fontSize: 14 }}>
            Your smart learning companion for coding, math & more
          </Typography>
        </Box>

        {/* CHAT BOX */}
        <Paper
          elevation={6}
          sx={{
            p: 2,
            height: 520,
            overflowY: "auto",
            borderRadius: 4,

            // glass effect (hard-coded)
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.10)",
            backdropFilter: "blur(14px)",
          }}
        >
          <Stack spacing={1.5}>
            {messages.map((msg, i) => (
              <Box
                key={i}
                sx={{
                  display: "flex",
                  justifyContent:
                    msg.role === "user" ? "flex-end" : "flex-start",

                  animation: "fadeIn 0.25s ease",

                  "@keyframes fadeIn": {
                    from: { opacity: 0, transform: "translateY(10px)" },
                    to: { opacity: 1, transform: "translateY(0)" },
                  },
                }}
              >
                <Box
                  sx={{
                    p: 1.5,
                    borderRadius: 3,
                    maxWidth: "75%",
                    whiteSpace: "pre-wrap",
                    lineHeight: 1.5,
                    fontSize: 14,

                    // USER BUBBLE
                    bgcolor: msg.role === "user" ? "#4F46E5" : "#111827",

                    color: "#FFFFFF",

                    border: msg.role === "ai" ? "1px solid #1F2937" : "none",

                    boxShadow: "0 8px 20px rgba(0,0,0,0.35)",
                  }}
                >
                  {msg.text}
                </Box>
              </Box>
            ))}

            {/* typing indicator */}
            {loading && (
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <CircularProgress size={14} sx={{ color: "#22C55E" }} />
                <Typography sx={{ color: "#94A3B8", fontSize: 13 }}>
                  AI is thinking...
                </Typography>
              </Box>
            )}

            <div ref={bottomRef} />
          </Stack>
        </Paper>

        {/* INPUT AREA */}
        <Box sx={{ display: "flex", gap: 1.5, mt: 2 }}>
          <TextField
            fullWidth
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask your AI tutor anything..."
            multiline
            maxRows={3}
            sx={{
              input: { color: "#FFFFFF" },
              textarea: { color: "#FFFFFF" },

              "& .MuiOutlinedInput-root": {
                background: "#111827",
                borderRadius: 3,

                "& fieldset": {
                  borderColor: "#1F2937",
                },
                "&:hover fieldset": {
                  borderColor: "#374151",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#4F46E5",
                },
              },
            }}
          />

          <Button
            variant="contained"
            onClick={sendMessage}
            disabled={loading || !input.trim()}
            sx={{
              px: 3,
              borderRadius: 3,
              background: "#4F46E5",
              fontWeight: 600,

              "&:hover": {
                background: "#4338CA",
              },
            }}
          >
            Send
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
