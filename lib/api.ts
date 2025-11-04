import axios from "axios";
import { AuthResponse, User, AttendanceRecord } from "../types";

const API = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

export function setToken(token?: string) {
  if (token) API.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  else delete API.defaults.headers.common["Authorization"];
}

export async function login(email: string, password: string) {
  const res = await API.post<AuthResponse>("/auth/login", { email, password });
  return res.data;
}

export async function getUsers() {
  const res = await API.get<User[]>("/users");
  return res.data;
}
export async function getUser(id: string) {
  const res = await API.get<User>(`/users/${id}`);
  return res.data;
}
export async function createUser(payload: Partial<User>) {
  const res = await API.post<User>("/users", payload);
  return res.data;
}
export async function updateUser(id: string, payload: Partial<User>) {
  const res = await API.put<User>(`/users/${id}`, payload);
  return res.data;
}

export async function recordAttendance(payload: Partial<AttendanceRecord>) {
  const res = await API.post<AttendanceRecord>("/attendance", payload);
  return res.data;
}
export async function getAttendanceHistory(user_id: string) {
  const res = await API.get<AttendanceRecord[]>(`/attendance/history/${user_id}`);
  return res.data;
}
export async function getAttendanceSummary(user_id: string) {
  const res = await API.get(`/attendance/summary/${user_id}`);
  return res.data;
}
