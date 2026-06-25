"use client";

import { useEffect, useState } from "react";
import { api } from "../../lib/api";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Stack,
} from "@mui/material";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();

  const [stats, setStats] = useState({
    courses: 0,
    enrolled: 0,
    completed: 0,
    certificates: 0,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get("/courses");

        setStats((prev) => ({
          ...prev,
          courses: res.data.length,
        }));
      } catch (err) {
        console.error("Failed to load courses", err);
      }
    };

    fetchData();
  }, []);

  const cards = [
    {
      label: "Courses",
      value: stats.courses,
      route: "/mod-apps/courses",
      buttonText: "View Courses",
    },
    {
      label: "Enrolled",
      value: stats.enrolled,
      route: "/mod-apps/enrollment",
      buttonText: "My Enrollments",
    },
    {
      label: "Completed",
      value: stats.completed,
      route: "/mod-apps/quiz",
      buttonText: "Take Quiz",
    },
    {
      label: "Certificates",
      value: stats.certificates,
      route: "/certificate",
      buttonText: "View Certificates",
    },
  ];

  return (
    <Grid container spacing={2} sx={{ p: 3 }}>
      {cards.map((item) => (
        <Grid size={{ xs: 12, md: 3 }} key={item.label}>
          <Card>
            <CardContent>
              <Typography variant="h6">{item.label}</Typography>
              <Typography variant="h4">{item.value}</Typography>

              <Button
                fullWidth
                variant="contained"
                sx={{ mt: 2 }}
                onClick={() => router.push(item.route)}
              >
                {item.buttonText}
              </Button>
            </CardContent>
          </Card>
        </Grid>
      ))}

      {/* Quick Actions */}
      <Grid size={{ xs: 12 }}>
        <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
          <Button
            variant="contained"
            color="primary"
            onClick={() => router.push("/mod-apps/ai-chat")}
          >
            AI Chat
          </Button>

          <Button
            variant="outlined"
            onClick={() => router.push("/mod-apps/courses")}
          >
            Courses
          </Button>

          <Button
            variant="outlined"
            onClick={() => router.push("/mod-apps/quiz/[quizid]")}
          >
            Quiz
          </Button>

          <Button
            variant="outlined"
            onClick={() => router.push("/mod-apps/certificate")}
          >
            Certificates
          </Button>
        </Stack>
      </Grid>
    </Grid>
  );
}
