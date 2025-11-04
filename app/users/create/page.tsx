"use client";
import React, { useState } from "react";
import { createUser } from "../../../lib/api";
import { Role } from "../../../types";

export default function CreateUserPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Role>("student");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      await createUser({ name, email, role });
      setMessage("User berhasil ditambahkan!");
    } catch {
      setMessage("Gagal menambah user");
    }
  }

  return (
    <div className="max-w-md bg-white p-6 rounded-xl shadow border border-gray-100">
      <h2 className="text-xl font-semibold mb-4">Tambah Pengguna Baru</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nama"
               className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400"/>
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email"
               className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400"/>
        <select value={role} onChange={(e) => setRole(e.target.value as Role)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400">
          <option value="student">Siswa</option>
          <option value="staff">Staff</option>
          <option value="admin">Admin</option>
        </select>
        <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700">Simpan</button>
        {message && <p className="text-sm mt-2">{message}</p>}
      </form>
    </div>
  );
}
