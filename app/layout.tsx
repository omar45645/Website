import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { SessionProvider } from "next-auth/react";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "Alpha Omega — Amman Operations Hub",
  description: "Internal portal for Alpha Omega Construction Group, Amman Office",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-ao-bg text-ao-text antialiased transition-colors duration-200">
        <SessionProvider>
          <ThemeProvider>
            <DashboardShell>
              {children}
            </DashboardShell>
            <Toaster position="bottom-right" richColors theme="system" />
          </ThemeProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
