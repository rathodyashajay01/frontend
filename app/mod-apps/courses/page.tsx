"use client";

import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Button,
  Grid,
  Box,
} from "@mui/material";
import Link from "next/link";
import { courseService } from "../../services/courseService";

export default function CoursesPage() {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    courseService
      .getAll()
      .then((res) => setCourses(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Typography>Loading...</Typography>;

  return (
    <Box sx={{ p: 3 }}>
      <Grid container spacing={2}>
        {courses.map((course) => (
          <Grid size={{ xs: 12, md: 4 }} key={course.id}>
            <Card>
              <CardContent>
                <Typography variant="h6">{course.title}</Typography>

                <Link href={`/mod-apps/learn/${course.id}`}>
                  <Button variant="contained" sx={{ mt: 2 }}>
                    View Course
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
