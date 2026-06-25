"use client";

import { useState } from "react";
import { api } from "../../lib/api";
import { Button } from "@mui/material";

export default function EnrollButton({
  courseId,
  onSuccess,
}: {
  courseId: string;
  onSuccess?: () => void;
}) {
  const [loading, setLoading] = useState(false);

  const enroll = async () => {
    setLoading(true);

    try {
      await api.post("/enrollment", {
        courseId,
      });

      onSuccess?.();
      alert("Enrolled successfully 🎓");
    } catch (err: any) {
      alert(err?.response?.data?.message || "Enrollment failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button
      variant="contained"
      onClick={enroll}
      disabled={loading}
      sx={{
        background: "#4F46E5",
        borderRadius: 2,
        textTransform: "none",
      }}
    >
      {loading ? "Enrolling..." : "Enroll Now"}
    </Button>
  );
}
