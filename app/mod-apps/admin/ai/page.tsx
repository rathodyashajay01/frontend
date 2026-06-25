"use client";

import { useEffect, useState } from "react";
import { Container, Typography, Grid, Card, CardContent } from "@mui/material";
import LoadingScreen from "../../../components/others/LoadingScreen";
import { adminApi } from "../../../lib/adminApi";

export default function AIPage() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    adminApi.getAIStats().then(setStats);
  }, []);

  if (!stats) return <LoadingScreen />;

  return (
    <Container>
      <Typography sx={{ variant: "h4", mb: 3 }}>🤖 AI Analytics</Typography>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Card>
            <CardContent>
              <Typography>Total Chats</Typography>
              <Typography variant="h4">{stats.totalChats}</Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Card>
            <CardContent>
              <Typography>Recommendations</Typography>
              <Typography variant="h4">{stats.totalRecommendations}</Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Card>
            <CardContent>
              <Typography>Active Users</Typography>
              <Typography variant="h4">{stats.activeUsers}</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
}
