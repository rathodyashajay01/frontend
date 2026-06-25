"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import { Box, Typography, Paper, Button } from "@mui/material";

import { api } from "../../../../../lib/api";
import GenerateQuizButton from "../../../../../components/ai/GenerateQuizButton";
import LoadingScreen from "../../../../../components/others/LoadingScreen";

export default function LessonPage() {
  const { lessonId } = useParams();

  const [lesson, setLesson] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [completed, setCompleted] = useState(false);

  // -----------------------------
  // FETCH LESSON
  // -----------------------------
  useEffect(() => {
    const fetchLesson = async () => {
      setLoading(true);
      setCompleted(false);

      try {
        const res = await api.get(`/lessons/${lessonId}`);
        setLesson(res.data);
      } catch (err) {
        console.error("Failed to load lesson:", err);
        setLesson(null);
      } finally {
        setLoading(false);
      }
    };

    if (lessonId) fetchLesson();
  }, [lessonId]);

  // -----------------------------
  // MARK COMPLETE
  // -----------------------------
  const markComplete = async () => {
    try {
      await api.post(`/progress/lesson/complete`, {
        lessonId,
      });

      setCompleted(true);

      // trigger sidebar refresh event
      window.dispatchEvent(new Event("progress-updated"));
    } catch (err) {
      console.error("Failed to mark complete:", err);
    }
  };

  // -----------------------------
  // LOADING STATE
  // -----------------------------
  if (loading) return <LoadingScreen />;

  // -----------------------------
  // NOT FOUND
  // -----------------------------
  if (!lesson) {
    return (
      <Typography sx={{ mt: 5, textAlign: "center" }}>
        Lesson not found
      </Typography>
    );
  }

  return (
    <Box sx={{ maxWidth: 900, mx: "auto" }}>
      {/* TITLE */}
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
        {lesson.title}
      </Typography>

      {/* CONTENT */}
      <Paper sx={{ p: 3, borderRadius: 2 }}>
        {lesson.type === "VIDEO" && lesson.videoUrl ? (
          <Box sx={{ position: "relative", paddingTop: "56.25%" }}>
            <iframe
              src={lesson.videoUrl}
              title={lesson.title}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                border: 0,
              }}
              allowFullScreen
            />
          </Box>
        ) : (
          <Typography
            sx={{
              whiteSpace: "pre-line",
              lineHeight: 1.7,
            }}
          >
            {lesson.content || "No content available for this lesson."}
          </Typography>
        )}
      </Paper>

      {/* ACTIONS */}
      <Box
        sx={{
          mt: 3,
          display: "flex",
          gap: 2,
          flexWrap: "wrap",
        }}
      >
        <Button
          variant="contained"
          color={completed ? "success" : "primary"}
          onClick={markComplete}
        >
          {completed ? "Completed ✔" : "Mark as Complete"}
        </Button>

        <GenerateQuizButton lessonId={lessonId as string} />
      </Box>
    </Box>
  );
}
