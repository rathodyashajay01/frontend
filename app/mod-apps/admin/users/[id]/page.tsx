"use client";

import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  Stack,
  TextField,
} from "@mui/material";
import { useParams } from "next/navigation";
import LoadingScreen from "../../../../components/others/LoadingScreen";
import { adminApi } from "../../../../lib/adminApi";

export default function UserDetailPage() {
  const { id } = useParams();
  const [user, setUser] = useState<any>(null);

  const fetchUser = async () => {
    const data = await adminApi.getUserById(id as string);
    setUser(data);
  };

  useEffect(() => {
    fetchUser();
  }, [id]);

  if (!user) return <LoadingScreen />;

  const handleRoleChange = async (role: string) => {
    await adminApi.updateUserRole(user.id, role);
    fetchUser();
  };

  return (
    <Container>
      <Typography sx={{ mb: 3 }} variant="h4">
        👤 User Detail
      </Typography>

      <Card>
        <CardContent>
          <Stack spacing={2}>
            <TextField label="Name" value={user.name} fullWidth />

            <TextField label="Email" value={user.email} fullWidth />

            <Typography>
              Role: <b>{user.role}</b>
            </Typography>

            <Stack direction="row" spacing={2}>
              <Button
                variant="contained"
                onClick={() => handleRoleChange("ADMIN")}
              >
                Make Admin
              </Button>

              <Button
                variant="contained"
                color="warning"
                onClick={() => handleRoleChange("INSTRUCTOR")}
              >
                Make Instructor
              </Button>

              <Button variant="outlined" color="error">
                Ban User
              </Button>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
    </Container>
  );
}
