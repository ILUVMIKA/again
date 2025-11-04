import "./globals.css";
import React from "react";
import Navbar from "./components/Navbar";

export const metadata = {
  title: "Presensi Online",
  description: "Aplikasi Presensi Online Sekolah",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="min-h-screen">
        <Navbar />
        <main className="max-w-6xl mx-auto p-6">{children}</main>
      </body>
    </html>
  );
}
