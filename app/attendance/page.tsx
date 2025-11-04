import AttendanceForm from "../components/AttendanceForm";

export default function AttendancePage() {
  return (
    <div className="max-w-lg">
      <h2 className="text-2xl font-bold text-blue-700 mb-6">Form Presensi Hari Ini</h2>
      <AttendanceForm />
    </div>
  );
}
