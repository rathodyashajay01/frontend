"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { api } from "../../../lib/api";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  List,
  ListItem,
} from "@mui/material";

export default function LearnPage() {
  const { courseId } = useParams();
  const router = useRouter();

  const [course, setCourse] = useState<any>(null);
  const [selectedLesson, setSelectedLesson] = useState<any>(null);

  useEffect(() => {
    if (!courseId) return;

    api.get(`/courses/${courseId}`).then((res) => {
      setCourse(res.data);

      const firstModule = res.data.modules?.[0];
      const firstLesson = firstModule?.lessons?.[0];

      if (firstLesson) {
        setSelectedLesson(firstLesson);
      }
    });
  }, [courseId]);

  const markComplete = async (lessonId: string) => {
    await api.post("/progress/complete", { lessonId });
    alert("Lesson marked complete");
  };

  if (!course) return <div>Loading course...</div>;

  return (
    <Grid container spacing={2} sx={{ p: 3 }}>
      {/* LEFT SIDE */}
      <Grid size={{ xs: 12, md: 3 }}>
        <Card>
          <CardContent>
            <Typography variant="h6">{course.title}</Typography>

            <List>
              {course.modules?.map((mod: any) => (
                <div key={mod.id}>
                  <Typography sx={{ mt: 2, fontWeight: "bold" }}>
                    {mod.title}
                  </Typography>

                  {mod.lessons?.map((lesson: any) => (
                    <ListItem
                      key={lesson.id}
                      onClick={() => setSelectedLesson(lesson)}
                      sx={{
                        cursor: "pointer",
                        color:
                          selectedLesson?.id === lesson.id ? "blue" : "black",
                      }}
                    >
                      {lesson.title}
                    </ListItem>
                  ))}
                </div>
              ))}
            </List>
          </CardContent>
        </Card>
      </Grid>

      {/* RIGHT SIDE */}
      <Grid size={{ xs: 12, md: 9 }}>
        <Card sx={{ minHeight: 500 }}>
          <CardContent>
            {selectedLesson ? (
              <>
                <Typography variant="h5">{selectedLesson.title}</Typography>

                <Typography sx={{ mt: 2 }}>
                  {selectedLesson.content || "No content available"}
                </Typography>

                {/* ✅ FIXED QUIZ BUTTON */}
                {selectedLesson.quizId && (
                  <Button
                    variant="contained"
                    sx={{ mt: 2 }}
                    onClick={() =>
                      router.push(`/apps/quiz/${selectedLesson.quizId}`)
                    }
                  >
                    Start Quiz
                  </Button>
                )}

                {selectedLesson.videoUrl && (
                  <video
                    src={selectedLesson.videoUrl}
                    controls
                    style={{ width: "100%", marginTop: 20 }}
                  />
                )}

                <Button
                  variant="contained"
                  sx={{ mt: 3 }}
                  onClick={() => markComplete(selectedLesson.id)}
                >
                  Mark as Complete
                </Button>
              </>
            ) : (
              <Typography>Select a lesson</Typography>
            )}
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}
