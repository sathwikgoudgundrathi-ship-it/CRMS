import axios from "axios";

const API_BASE_URL = "http://localhost:5001";

export const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: false,
});

export interface AuthUser {
  id: number;
  name: string;
  email: string;
}

export interface AuthResponse {
  message: string;
  token?: string;
  user?: AuthUser;
}

export interface BookingPayload {
  userId?: number;
  resourceId: number;
  resourceName: string;
  date: string;
  timeSlot: string;
  purpose: string;
  requesterName: string;
  requesterEmail: string;
}

export interface BookingResponse {
  message: string;
  booking: any;
}

export async function loginApi(params: { email: string; password: string }) {
  const res = await api.post<AuthResponse>("/auth/login", params);
  return res.data;
}

export async function registerApi(params: {
  name: string;
  email: string;
  password: string;
}) {
  const res = await api.post<AuthResponse>("/auth/register", params);
  return res.data;
}

export async function createBookingApi(payload: BookingPayload) {
  const res = await api.post<BookingResponse>("/bookings", payload);
  return res.data;
}

