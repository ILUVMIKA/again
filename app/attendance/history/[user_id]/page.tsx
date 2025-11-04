"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function HistoryPage() {
  const { user_id } = useParams() as { user_id: string };
  const [records, setRecords] = useState<any[]>([]);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/attendance/history/${user_id}`)
      .then((r) => r.json()).then(setRecords).catch(console.error);
  }, [user_id]);

  return (
    <div>
      <h2 className="text-xl font-semibold">Riwayat Presensi</h2>
      <div className="mt-4 space-y-2">
        {records.map((r) => (
          <div key={r.id} className="p-3 bg-white rounded shadow-sm">
            <div className="font-medium">{new Date(r.date).toLocaleString()}</div>
            <div className="text-sm text-gray-600">Status: {r.status}</div>
            {r.note && <div className="text-sm italic">{r.note}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
