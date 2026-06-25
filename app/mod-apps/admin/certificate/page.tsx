"use client";

import { useEffect, useState } from "react";
import { api } from "../../../lib/api";
import { Card, CardContent, Typography, Grid } from "@mui/material";

export default function CertificatesPage() {
  const [data, setData] = useState([]);

  useEffect(() => {
    api.get("/admin/certificates").then((res) => setData(res.data));
  }, []);

  return (
    <Grid container spacing={2}>
      {data.map((c: any) => (
        <Grid size={{ xs: 12, md: 6 }} key={c.id}>
          <Card>
            <CardContent>
              <Typography>{c.user.name}</Typography>
              <Typography>{c.course.title}</Typography>
              <Typography>{c.certificateNo}</Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}
