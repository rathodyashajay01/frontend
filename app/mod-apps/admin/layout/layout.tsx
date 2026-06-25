"use client";

import { Box, Drawer, List, ListItemButton, ListItemText } from "@mui/material";
import Link from "next/link";
import type { ComponentType, ReactNode } from "react";
import ProtectedRoute from "../../../components/auth/ProtectedRoute";

const ProtectedRouteWithRoles = ProtectedRoute as ComponentType<{
  children: ReactNode;
  roles: string[];
}>;

const menu = [
  { label: "Dashboard", path: "/admin" },
  { label: "Users", path: "/admin/users" },
  { label: "Courses", path: "/admin/courses" },
  { label: "Certificates", path: "/admin/certificates" },
  { label: "AI Analytics", path: "/admin/ai" },
  { label: "Analytics", path: "/admin/analytics" },
];

export default function AdminLayout({ children }: any) {
  return (
    <ProtectedRouteWithRoles roles={["ADMIN"]}>
      <Box sx={{ display: "flex" }}>
        {/* SIDEBAR */}
        <Drawer variant="permanent">
          <List sx={{ width: 240 }}>
            {menu.map((item) => (
              <Link href={item.path} key={item.path}>
                <ListItemButton>
                  <ListItemText primary={item.label} />
                </ListItemButton>
              </Link>
            ))}
          </List>
        </Drawer>

        {/* MAIN */}
        <Box sx={{ flex: 1, p: 3, ml: 30 }}>{children}</Box>
      </Box>
    </ProtectedRouteWithRoles>
  );
}
