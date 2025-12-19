import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { AuthOverlay } from "@/components/auth/AuthOverlay";

import { Navbar } from "@/components/common/Navbar";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Buildo - Voice AI Project Management",
  description: "Project management, powered by Voice AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${manrope.variable} antialiased bg-black text-white overflow-hidden`}
      >
        <AuthProvider>
          <AuthOverlay />
          <Navbar />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
