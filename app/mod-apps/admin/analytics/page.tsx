"use client";

import { useEffect, useState } from "react";
import { Grid, Typography } from "@mui/material";
import StatCard from "../../../components/analytic/StatCard";
import GrowthChart from "../../../components/analytic/LineChart";
import CourseChart from "../../../components/analytic/BarChart";
import QuizPie from "../../../components/analytic/PieChart";
import LoadingScreen from "../../../components/others/LoadingScreen";
import { adminApi } from "../../../lib/adminApi";

export default function AnalyticsPage() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const load = async () => {
      const overview = await adminApi.getAnalyticsOverview();
      const growth = await adminApi.getUserGrowth();
      const courses = await adminApi.getCourseEngagement();
      const quiz = await adminApi.getQuizStats();

      setData({ overview, growth, courses, quiz });
    };

    load();
  }, []);

  if (!data) return <LoadingScreen />;

  return (
    <>
      <Typography sx={{ variant: "h4", fontWeight: 600, mb: 3 }}>
        📊 Analytics Dashboard
      </Typography>

      {/* STATS */}
      <Grid container sx={{ spacing: 2, mb: 3 }}>
        <Grid size={{ xs: 12, md: 3 }}>
          <StatCard title="Total Users" value={data.overview.users} />
        </Grid>

        <Grid size={{ xs: 12, md: 3 }}>
          <StatCard title="Active Courses" value={data.overview.courses} />
        </Grid>

        <Grid size={{ xs: 12, md: 3 }}>
          <StatCard title="Quiz Attempts" value={data.overview.quizzes} />
        </Grid>

        <Grid size={{ xs: 12, md: 3 }}>
          <StatCard title="AI Interactions" value={data.overview.aiChats} />
        </Grid>
      </Grid>

      {/* CHARTS */}
      <Grid container sx={{ spacing: 3 }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography sx={{ mb: 1 }}>📈 User Growth</Typography>
          <GrowthChart data={data.growth} />
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Typography sx={{ mb: 1 }}>📚 Course Engagement</Typography>
          <CourseChart data={data.courses} />
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Typography sx={{ mb: 1 }}>🧪 Quiz Performance</Typography>
          <QuizPie data={data.quiz} />
        </Grid>
      </Grid>
    </>
  );
}
