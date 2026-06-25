"use client";

import { useEffect, useState } from "react";
import { Container, Typography, Button, Stack } from "@mui/material";
import { useRouter } from "next/navigation";
import LoadingScreen from "../../../components/others/LoadingScreen";
import { adminApi } from "../../../lib/adminApi";
import UserTable from "../../../components/others/UserTable";

export default function UsersPage() {
  const [users, setUsers] = useState<any[] | null>(null);
  const router = useRouter();

  const fetchUsers = async () => {
    const data = await adminApi.getUsers();
    setUsers(data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  if (!users) return <LoadingScreen />;

  return (
    <Container>
      <Stack
        sx={{
          mb: 3,
          direction: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography variant="h4">👥 Users Management</Typography>

        <Button variant="contained" onClick={fetchUsers}>
          Refresh
        </Button>
      </Stack>

      <UserTable
        users={users}
        onView={(id: any) => router.push(`/admin/users/${id}`)}
        onUpdated={fetchUsers}
      />
    </Container>
  );
}
