"use client";

import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Grid,
  Typography,
  AppBar,
  Toolbar,
} from "@mui/material";

import SchoolIcon from "@mui/icons-material/School";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import Link from "next/link";

export default function Home() {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f7fb" }}>
      {/* NAVIGATION BAR */}
      <AppBar position="sticky" elevation={2} sx={{ bgcolor: "#111827" }}>
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography>🚀 AI LMS</Typography>

          <Box sx={{ display: "flex", gap: 2 }}>
            <Button color="inherit" component={Link} href="/">
              Home
            </Button>

            <Button color="inherit" component={Link} href="./apps/courses">
              Courses
            </Button>

            <Button
              variant="contained"
              component={Link}
              href="./apps/dashboard"
            >
              Dashboard
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      {/* HERO SECTION */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Box sx={{ textAlign: "center", mb: 6 }}>
          <Typography
            sx={{
              animation: "fadeIn 1s ease-in-out",
              "@keyframes fadeIn": {
                from: { opacity: 0, transform: "translateY(20px)" },
                to: { opacity: 1, transform: "translateY(0)" },
              },
            }}
          >
            AI Learning Management System
          </Typography>

          <Typography
            sx={{ color: "text.secondary", mt: 2, fontSize: "1.1rem" }}
          >
            Learn smarter with AI-powered courses, quizzes, and recommendations
          </Typography>

          <Box
            sx={{ mt: 4, display: "flex", gap: 2, justifyContent: "center" }}
          >
            <Button
              variant="contained"
              size="large"
              component={Link}
              href="./apps/dashboard"
              sx={{ borderRadius: 3 }}
            >
              Go to Dashboard
            </Button>

            <Button
              variant="outlined"
              size="large"
              component={Link}
              href="./apps/courses"
              sx={{ borderRadius: 3 }}
            >
              Browse Courses
            </Button>
            <Button
              variant="outlined"
              size="large"
              component={Link}
              href="/mod-apps/register"
              sx={{ borderRadius: 3 }}
            >
              Register
            </Button>
          </Box>
        </Box>

        {/* FEATURES */}
        <Grid container spacing={4} sx={{ mt: 4 }}>
          <Grid size={{ xs: 12, md: 4 }} sx={{ mb: 4 }}>
            <FeatureCard
              icon={<SchoolIcon fontSize="large" />}
              title="Courses"
              desc="Structured learning paths with modules, lessons, and quizzes"
            />
          </Grid>

          <Grid size={{ xs: 12, md: 4 }} sx={{ mb: 4 }}>
            <FeatureCard
              icon={<SmartToyIcon fontSize="large" />}
              title="AI Tutor"
              desc="Ask questions and get instant AI-powered explanations"
            />
          </Grid>

          <Grid size={{ xs: 12, md: 4 }} sx={{ mb: 4 }}>
            <FeatureCard
              icon={<TrendingUpIcon fontSize="large" />}
              title="Progress Tracking"
              desc="Track your learning progress and earn certificates"
            />
          </Grid>
        </Grid>

        {/* FOOTER */}
        <Box sx={{ textAlign: "center", mt: 10 }}>
          <Typography sx={{ color: "text.secondary" }}>
            Built with Next.js + NestJS + Prisma + AI
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

/* FEATURE CARD */
function FeatureCard({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <Card
      sx={{
        height: "100%",
        borderRadius: 4,
        p: 2,
        textAlign: "center",
        transition: "all 0.3s ease",
        "&:hover": {
          transform: "translateY(-10px)",
          boxShadow: 6,
        },
      }}
    >
      <CardContent>
        <Box sx={{ mb: 2, color: "#6366f1" }}>{icon}</Box>

        <Typography>{title}</Typography>

        <Typography sx={{ color: "text.secondary", mt: 1 }}>{desc}</Typography>
      </CardContent>
    </Card>
  );
}
