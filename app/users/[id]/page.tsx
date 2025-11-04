"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getUser } from "../../../lib/api";
import { User } from "../../../types";

export default function UserDetail() {
  const { id } = useParams() as { id: string };
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => { getUser(id).then(setUser).catch(console.error); }, [id]);

  if (!user) return <p>Loading...</p>;

  return (
    <div className="max-w-lg bg-white p-6 rounded-xl shadow border border-gray-100">
      <h3 className="text-lg font-semibold mb-2">{user.name}</h3>
      <p className="text-sm">Email: {user.email}</p>
      <p className="text-sm">Role: {user.role}</p>
      {user.class && <p className="text-sm">Kelas: {user.class}</p>}
    </div>
  );
}
