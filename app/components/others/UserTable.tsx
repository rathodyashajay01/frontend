"use client";

import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { Button, Chip, Stack } from "@mui/material";
import { adminApi } from "../../lib/adminApi";

export default function UserTable({ users, onView, onUpdated }: any) {
  const handleBan = async (id: string) => {
    await adminApi.banUser(id);
    onUpdated();
  };

  const handleRoleChange = async (id: string, role: string) => {
    await adminApi.updateUserRole(id, role);
    onUpdated();
  };

  const columns: GridColDef[] = [
    { field: "id", headerName: "ID", width: 120 },

    { field: "name", headerName: "Name", width: 180 },

    { field: "email", headerName: "Email", width: 220 },

    {
      field: "role",
      headerName: "Role",
      width: 140,
      renderCell: (params) => (
        <Chip
          label={params.value}
          color={
            params.value === "ADMIN"
              ? "error"
              : params.value === "INSTRUCTOR"
                ? "warning"
                : "primary"
          }
        />
      ),
    },

    {
      field: "actions",
      headerName: "Actions",
      width: 320,
      renderCell: (params) => (
        <Stack direction="row" spacing={1}>
          <Button
            size="small"
            variant="outlined"
            onClick={() => onView(params.row.id)}
          >
            View
          </Button>

          <Button
            size="small"
            color="warning"
            onClick={() => handleRoleChange(params.row.id, "INSTRUCTOR")}
          >
            Instructor
          </Button>

          <Button
            size="small"
            color="error"
            onClick={() => handleBan(params.row.id)}
          >
            Ban
          </Button>
        </Stack>
      ),
    },
  ];

  return (
    <div style={{ height: 600, width: "100%" }}>
      <DataGrid rows={users} columns={columns} />
    </div>
  );
}
