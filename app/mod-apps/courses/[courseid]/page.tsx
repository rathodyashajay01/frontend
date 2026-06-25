"use client";

import { useEffect, useState } from "react";
import { api } from "../../../lib/api";
import { useParams } from "next/navigation";
import { Typography, Card, CardContent, Button } from "@mui/material";

export default function CourseDetailPage() {
  const { id } = useParams();
  const [course, setCourse] = useState<any>(null);

  useEffect(() => {
    if (!id) return;
    api.get(`/courses/${id}`).then((res) => setCourse(res.data));
  }, [id]);

  if (!course) return <div>Loading...</div>;

  return (
    <Card sx={{ m: 3, p: 2 }}>
      <CardContent>
        <Typography variant="h4">{course.title}</Typography>

        <Typography sx={{ mt: 2 }}>
          {course.description || "No description"}
        </Typography>

        <Button variant="contained" sx={{ mt: 3 }}>
          Enroll
        </Button>
      </CardContent>
    </Card>
  );
}
