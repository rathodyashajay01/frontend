"use client";

import { useEffect, useState } from "react";
import { api } from "../../lib/api";

import {
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  CircularProgress,
  Divider,
} from "@mui/material";

export default function CertificatePage() {
  const [certificates, setCertificates] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCertificates = async () => {
      try {
        const userStr = localStorage.getItem("user");
        const user = userStr ? JSON.parse(userStr) : null;

        if (!user?.id) return;

        const res = await api.get(`/certificate/user/${user.id}`);

        setCertificates(res.data);
      } catch (err) {
        console.log("Failed to load certificates:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCertificates();
  }, []);

  // ---------------- LOADING ----------------
  if (loading) {
    return (
      <Box sx={{ p: 3, textAlign: "center" }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3, maxWidth: 900, mx: "auto" }}>
      {/* HEADER */}
      <Typography sx={{ variant: "h4", fontWeight: 700, mb: 3 }}>
        My Certificates 🏆
      </Typography>

      {/* EMPTY STATE */}
      {certificates.length === 0 ? (
        <Box
          sx={{
            textAlign: "center",
            mt: 5,
            p: 4,
            border: "1px dashed #ccc",
            borderRadius: 2,
          }}
        >
          <Typography variant="h6">No certificates yet</Typography>

          <Typography sx={{ color: "gray", mt: 1 }}>
            Complete a course to earn your first certificate
          </Typography>
        </Box>
      ) : (
        certificates.map((cert) => (
          <Card
            key={cert.id}
            sx={{
              mb: 2,
              borderRadius: 2,
              boxShadow: 3,
            }}
          >
            <CardContent>
              {/* COURSE NAME */}
              <Typography sx={{ variant: "h6", fontWeight: 600 }}>
                {cert.course.title}
              </Typography>

              <Divider sx={{ my: 1 }} />

              {/* CERT ID */}
              <Typography sx={{ fontSize: 14, color: "gray" }}>
                Certificate ID
              </Typography>
              <Typography sx={{ fontWeight: 500 }}>
                {cert.certificateNo}
              </Typography>

              {/* ISSUED DATE */}
              <Typography sx={{ mt: 1, fontSize: 14, color: "gray" }}>
                Issued
              </Typography>
              <Typography>
                {new Date(cert.issuedAt).toLocaleDateString()}
              </Typography>

              {/* ACTION */}
              <Button
                sx={{ mt: 2 }}
                variant="contained"
                onClick={() =>
                  window.open(
                    `${process.env.NEXT_PUBLIC_API_URL}/certificate/${cert.id}`,
                    "_blank",
                  )
                }
              >
                Download Certificate
              </Button>
            </CardContent>
          </Card>
        ))
      )}
    </Box>
  );
}
