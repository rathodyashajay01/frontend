"use client";

import { Drawer, List, ListItemButton, ListItemText } from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import SchoolIcon from "@mui/icons-material/School";
import SmartToyIcon from "@mui/icons-material/SmartToy";

export default function Sidebar() {
  return (
    <Drawer variant="permanent">
      <List sx={{ width: 240 }}>
        <ListItemButton href="/dashboard">
          <DashboardIcon sx={{ mr: 1 }} />
          <ListItemText primary="Dashboard" />
        </ListItemButton>

        <ListItemButton href="/courses">
          <SchoolIcon sx={{ mr: 1 }} />
          <ListItemText primary="Courses" />
        </ListItemButton>

        <ListItemButton href="/ai-chat">
          <SmartToyIcon sx={{ mr: 1 }} />
          <ListItemText primary="AI Chat" />
        </ListItemButton>
      </List>
    </Drawer>
  );
}
