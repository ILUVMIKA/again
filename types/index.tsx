export type Role = "student" | "staff" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  class?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface AttendanceRecord {
  id: string;
  user_id: string;
  date: string; // ISO
  status: "present" | "absent" | "late" | "excused";
  note?: string;
}
