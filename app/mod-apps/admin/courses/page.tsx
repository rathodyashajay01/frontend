"use client";

import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  Chip,
} from "@mui/material";

import LoadingScreen from "../../../components/others/LoadingScreen";
import { adminApi } from "../../../lib/adminApi";

type Course = {
  id: string;
  title: string;
  published: boolean;
  price: number;
};

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[] | null>(null);

  useEffect(() => {
    adminApi.getCourses().then(setCourses);
  }, []);

  if (!courses) return <LoadingScreen />;

  return (
    <Container>
      <Typography sx={{ variant: "h4", mb: 3 }}>📚 Courses</Typography>

      <Grid container spacing={2}>
        {courses.map((course) => (
          <Grid size={{ xs: 12, md: 6 }} key={course.id}>
            <Card>
              <CardContent>
                <Typography variant="h6">{course.title}</Typography>

                <Typography color="text.secondary">₹{course.price}</Typography>

                <Chip
                  label={course.published ? "Published" : "Draft"}
                  color={course.published ? "success" : "default"}
                  sx={{ mt: 1 }}
                />
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
