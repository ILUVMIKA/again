export default function HomePage() {
  return (
    <section className="text-center mt-10">
      <h1 className="text-3xl font-bold text-blue-700">Dashboard Presensi Online</h1>
      <p className="mt-4 text-gray-600">Selamat datang di sistem presensi online sekolah!</p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10 max-w-4xl mx-auto">
        <div className="bg-white p-6 rounded-xl shadow border border-gray-100">
          <p className="text-gray-600 text-sm">Total Pengguna</p>
          <p className="text-2xl font-bold text-blue-700">—</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow border border-gray-100">
          <p className="text-gray-600 text-sm">Presensi Hari Ini</p>
          <p className="text-2xl font-bold text-blue-700">—</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow border border-gray-100">
          <p className="text-gray-600 text-sm">Izin / Absen</p>
          <p className="text-2xl font-bold text-blue-700">—</p>
        </div>
      </div>
    </section>
  );
}
