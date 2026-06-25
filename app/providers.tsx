"use client";

import React from "react";
import ThemeProviderWrapper from "./theme-provider";
import AuthProvider from "@/app/context/auth-context";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProviderWrapper>
      <AuthProvider>{children}</AuthProvider>
    </ThemeProviderWrapper>
  );
}
