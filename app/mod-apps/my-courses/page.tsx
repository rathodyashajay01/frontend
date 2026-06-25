"use client";

import { useEffect, useState } from "react";
import { api } from "../../lib/api";
import { Card, CardContent, Typography, Grid } from "@mui/material";

export default function MyCoursesPage() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    api.get("/enrollment/my-courses").then((res) => setCourses(res.data));
  }, []);

  return (
    <Grid sx={{ spacing: 2, p: 3 }}>
      {courses.map((c: any) => (
        <Grid sx={{ xs: 12, md: 4 }} key={c.id}>
          <Card>
            <CardContent>
              <Typography variant="h6">{c.course.title}</Typography>
              <Typography>Progress: {c.progressPct || 0}%</Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}
