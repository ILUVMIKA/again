"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function SummaryPage() {
  const { user_id } = useParams() as { user_id: string };
  const [summary, setSummary] = useState<any>(null);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/attendance/summary/${user_id}`)
      .then((r) => r.json()).then(setSummary).catch(console.error);
  }, [user_id]);

  if (!summary) return <p>Loading...</p>;

  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="font-semibold mb-2">Rekap Presensi Bulanan</h3>
      <pre className="text-sm text-gray-700">{JSON.stringify(summary, null, 2)}</pre>
    </div>
  );
}
