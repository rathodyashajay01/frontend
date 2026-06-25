"use client";

import { useEffect, useState } from "react";
import { Grid, Card, CardContent, Typography } from "@mui/material";
import LoadingScreen from "../../../components/others/LoadingScreen";
import { adminApi } from "../../../lib/adminApi";

export default function AdminDashboard() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    adminApi.getSummary().then(setData);
  }, []);

  if (!data) return <LoadingScreen />;

  return (
    <>
      <Typography sx={{ variant: "h4", fontWeight: 600, mb: 3 }}>
        Admin Dashboard ⚙️
      </Typography>

      <Grid container spacing={2}>
        {[
          { label: "Total Users", value: data.users },
          { label: "Total Courses", value: data.courses },
          { label: "Certificates", value: data.certificates },
        ].map((item) => (
          <Grid size={{ xs: 12, md: 4 }} key={item.label}>
            <Card>
              <CardContent>
                <Typography color="text.secondary">{item.label}</Typography>
                <Typography variant="h4">{item.value}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </>
  );
}
