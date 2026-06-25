"use client";

import { useEffect, useState } from "react";
import { api } from "../../lib/api";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Stack,
  CircularProgress,
} from "@mui/material";

type Enrollment = {
  id: string;
  course: {
    id: string;
    title: string;
    description?: string;
  };
};

export default function MyEnrollmentsPage() {
  const [data, setData] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const fetchEnrollments = async () => {
    setLoading(true);

    try {
      const res = await api.get("/enrollment");
      setData(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnrollments();
  }, []);

  const unenroll = async (courseId: string) => {
    setActionLoading(courseId);

    try {
      await api.delete("/enrollment", {
        data: { courseId },
      });

      setData((prev) => prev.filter((e) => e.course.id !== courseId));
    } catch (err) {
      alert("Failed to unenroll");
    } finally {
      setActionLoading(null);
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: 900, mx: "auto", mt: 4, px: 2 }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 700 }}>
        🎓 My Learning Dashboard
      </Typography>

      {data.length === 0 ? (
        <Typography>No enrollments yet.</Typography>
      ) : (
        <Stack spacing={2}>
          {data.map((enroll) => (
            <Card
              key={enroll.id}
              sx={{
                borderRadius: 3,
                boxShadow: 3,
              }}
            >
              <CardContent>
                <Typography variant="h6">{enroll.course.title}</Typography>

                <Typography variant="body2" sx={{ color: "gray", mb: 2 }}>
                  {enroll.course.description || "No description available"}
                </Typography>

                <Button
                  variant="outlined"
                  color="error"
                  onClick={() => unenroll(enroll.course.id)}
                  disabled={actionLoading === enroll.course.id}
                >
                  {actionLoading === enroll.course.id
                    ? "Removing..."
                    : "Unenroll"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </Stack>
      )}
    </Box>
  );
}
