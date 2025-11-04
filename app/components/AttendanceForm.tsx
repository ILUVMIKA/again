"use client";
import React, { useState } from "react";
import { recordAttendance } from "../../lib/api";

export default function AttendanceForm() {
  const [userId, setUserId] = useState("");
  const [status, setStatus] = useState<"present" | "absent" | "late" | "excused">("present");
  const [note, setNote] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      await recordAttendance({
        user_id: userId,
        date: new Date().toISOString(),
        status,
        note,
      });
      setMessage("Presensi berhasil disimpan!");
    } catch {
      setMessage("Gagal mencatat presensi");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 bg-white p-4 rounded shadow-md max-w-md"
    >
      <input
        value={userId}
        onChange={(e) => setUserId(e.target.value)}
        placeholder="User ID"
        className="w-full p-2 border rounded"
      />
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value as any)}
        className="w-full p-2 border rounded"
      >
        <option value="present">Hadir</option>
        <option value="late">Terlambat</option>
        <option value="absent">Absen</option>
        <option value="excused">Izin</option>
      </select>
      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Catatan (opsional)"
        className="w-full p-2 border rounded"
      />
      <button type="submit" className="w-full bg-green-600 text-white py-2 rounded">
        Simpan Presensi
      </button>
      {message && <p className="text-sm mt-2">{message}</p>}
    </form>
  );
}
