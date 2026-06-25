"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { api } from "../../../../lib/api";

import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Chip,
  Grid,
  Stack,
  Divider,
} from "@mui/material";

export default function AdminCourseDetailPage() {
  const { id } = useParams();
  const router = useRouter();

  const [course, setCourse] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const loadCourse = async () => {
    setLoading(true);
    const res = await api.get(`/admin/courses/${id}`);
    setCourse(res.data);
    setLoading(false);
  };

  useEffect(() => {
    if (id) loadCourse();
  }, [id]);

  // ---------------- ACTIONS ----------------

  const togglePublish = async () => {
    await api.patch(`/admin/courses/${id}/publish`);
    loadCourse();
  };

  const deleteCourse = async () => {
    await api.delete(`/admin/courses/${id}`);
    router.push("/admin/courses");
  };

  // ---------------- LOADING ----------------

  if (loading) return <Typography>Loading...</Typography>;
  if (!course) return <Typography>Course not found</Typography>;

  return (
    <Box sx={{ p: 3 }}>
      {/* HEADER */}
      <Stack sx={{ direction: "row", justifyContent: "space-between" }}>
        <Box>
          <Typography variant="h4">{course.title}</Typography>

          <Typography color="text.secondary">{course.description}</Typography>

          <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
            <Chip
              label={course.published ? "Published" : "Draft"}
              color={course.published ? "success" : "default"}
            />

            <Chip label={`₹${course.price}`} />
            <Chip label={course.level} />
          </Stack>
        </Box>

        {/* ACTION BUTTONS */}
        <Stack direction="row" spacing={2}>
          <Button variant="contained" onClick={togglePublish}>
            {course.published ? "Unpublish" : "Publish"}
          </Button>

          <Button
            variant="outlined"
            onClick={() => router.push(`/admin/courses/${id}/editor`)}
          >
            Open Editor
          </Button>

          <Button variant="outlined" color="error" onClick={deleteCourse}>
            Delete
          </Button>
        </Stack>
      </Stack>

      <Divider sx={{ my: 3 }} />

      {/* STATS GRID */}
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Card>
            <CardContent>
              <Typography>Enrollments</Typography>
              <Typography variant="h5">
                {course._count?.enrollments || 0}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Card>
            <CardContent>
              <Typography>Modules</Typography>
              <Typography variant="h5">
                {course.modules?.length || 0}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Card>
            <CardContent>
              <Typography>Quizzes</Typography>
              <Typography variant="h5">
                {course.quizzes?.length || 0}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* MODULE PREVIEW */}
      <Box sx={{ mt: 4 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>
          Modules
        </Typography>

        {course.modules?.length === 0 && (
          <Typography>No modules created yet</Typography>
        )}

        {course.modules?.map((module: any) => (
          <Card key={module.id} sx={{ mb: 2 }}>
            <CardContent>
              <Typography sx={{ fontWeight: 600 }}>
                📦 {module.title}
              </Typography>

              <Typography variant="body2" color="text.secondary">
                Lessons: {module.lessons?.length || 0}
              </Typography>

              <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                {module.lessons?.slice(0, 3).map((lesson: any) => (
                  <Chip key={lesson.id} label={lesson.title} size="small" />
                ))}
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
}
