"use client";
import React, { useEffect, useState } from "react";
import { User } from "../../types";

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/users`)
      .then((r) => r.json())
      .then(setUsers)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="mt-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-blue-700">Daftar Pengguna</h2>
        <a href="/users/create" className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700">Tambah</a>
      </div>

      {loading ? (
        <p>Memuat...</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {users.map((u) => (
            <div key={u.id} className="p-5 bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition">
              <div className="font-semibold">{u.name}</div>
              <div className="text-sm text-gray-600">{u.email}</div>
              <div className="text-sm mt-1 text-gray-500">{u.role}</div>
              <a href={`/users/${u.id}`} className="inline-block mt-3 text-blue-600 hover:underline text-sm font-medium">
                Lihat Detail →
              </a>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
