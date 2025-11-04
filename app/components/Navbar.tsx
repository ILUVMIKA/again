"use client";
import React from "react";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const link = (href: string, label: string) => (
    <a
      href={href}
      className={`px-3 py-2 rounded-lg text-sm transition ${
        pathname === href ? "bg-blue-100 text-blue-700 font-medium" : "text-gray-700 hover:bg-gray-100"
      }`}
    >
      {label}
    </a>
  );

  function logout() {
    localStorage.removeItem("token");
    window.location.href = "/login";
  }

  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <a href="/" className="text-2xl font-bold text-blue-700">Presensi</a>
        <div className="flex items-center gap-2">
          {link("/", "Dashboard")}
          {link("/users", "Users")}
          {link("/attendance", "Attendance")}
          <button onClick={logout} className="ml-2 px-3 py-2 border rounded-lg text-sm hover:bg-gray-100">
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
