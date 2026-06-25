"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";

import {
  Box,
  Typography,
  List,
  ListItemButton,
  ListItemText,
  Divider,
  Paper,
  Collapse,
  CircularProgress,
} from "@mui/material";

import { api } from "../../lib/api";

export default function LessonSidebar() {
  const router = useRouter();
  const params = useParams();

  const courseId = params.courseId;
  const lessonId = params.lessonId;

  const [course, setCourse] = useState<any>(null);
  const [progress, setProgress] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [openModules, setOpenModules] = useState<Record<string, boolean>>({});

  // -----------------------------
  // FETCH COURSE + PROGRESS
  // -----------------------------
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const [courseRes, progressRes] = await Promise.all([
          api.get(`/courses/${courseId}`),
          api.get(`/progress/me?courseId=${courseId}`),
        ]);

        setCourse(courseRes.data);
        setProgress(progressRes.data);

        // open modules by default
        const initial: Record<string, boolean> = {};
        courseRes.data.modules?.forEach((m: any) => {
          initial[m.id] = true;
        });
        setOpenModules(initial);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (courseId) fetchData();
  }, [courseId]);

  // -----------------------------
  // MODULE TOGGLE
  // -----------------------------
  const toggleModule = (id: string) => {
    setOpenModules((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // -----------------------------
  // NAVIGATION
  // -----------------------------
  const goToLesson = (id: string) => {
    router.push(`/courses/${courseId}/lessons/${id}`);
  };

  // -----------------------------
  // CHECK COMPLETED LESSON
  // -----------------------------
  const isCompleted = (id: string) => {
    return progress?.some((p) => p.lessonId === id && p.completed);
  };

  // -----------------------------
  // LOADING STATE
  // -----------------------------
  if (loading) {
    return (
      <Box sx={{ p: 2 }}>
        <CircularProgress size={20} />
      </Box>
    );
  }

  if (!course) return null;

  // -----------------------------
  // COURSE PROGRESS CALC
  // -----------------------------
  const totalLessons =
    course.modules?.reduce(
      (acc: number, m: any) => acc + m.lessons.length,
      0,
    ) || 0;

  const completedLessons = progress?.filter((p) => p.completed).length;

  const progressPct =
    totalLessons === 0
      ? 0
      : Math.round((completedLessons / totalLessons) * 100);

  // -----------------------------
  // UI
  // -----------------------------
  return (
    <Paper
      sx={{
        width: 300,
        height: "100vh",
        overflowY: "auto",
        p: 1,
        position: "sticky",
        top: 0,
      }}
    >
      {/* COURSE HEADER */}
      <Box sx={{ p: 2 }}>
        <Typography variant="h6">{course.title}</Typography>

        {/* Progress Bar */}
        <Typography variant="caption">Progress: {progressPct}%</Typography>

        <Box
          sx={{
            height: 6,
            bgcolor: "#e0e0e0",
            borderRadius: 5,
            mt: 1,
          }}
        >
          <Box
            sx={{
              width: `${progressPct}%`,
              height: "100%",
              bgcolor: "primary.main",
              borderRadius: 5,
            }}
          />
        </Box>
      </Box>

      <Divider />

      {/* MODULES */}
      {course.modules?.map((module: any) => (
        <Box key={module.id}>
          <ListItemButton onClick={() => toggleModule(module.id)}>
            <ListItemText primary={module.title} />
          </ListItemButton>

          <Collapse in={openModules[module.id]}>
            <List dense>
              {module.lessons?.map((lesson: any) => (
                <ListItemButton
                  key={lesson.id}
                  onClick={() => goToLesson(lesson.id)}
                  selected={lesson.id === lessonId}
                  sx={{ pl: 4 }}
                >
                  <ListItemText
                    primary={
                      isCompleted(lesson.id)
                        ? `✔ ${lesson.title}`
                        : lesson.title
                    }
                  />
                </ListItemButton>
              ))}
            </List>
          </Collapse>
        </Box>
      ))}
    </Paper>
  );
}
