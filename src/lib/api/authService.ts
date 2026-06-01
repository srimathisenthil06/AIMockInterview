import { api } from "./client";

export interface User {
  id: string;
  fullName: string;
  email: string;
  role: string;
  profileImage: string | null;
  education: string | null;
  skills: string[];
  bio?: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: { token: string; user: User };
}

export interface MeResponse {
  success: boolean;
  message: string;
  data: { user: User };
}

export const authService = {
  register: (payload: { fullName: string; email: string; password: string }) =>
    api.post<AuthResponse>("/auth/register", payload),

  login: (payload: { email: string; password: string }) =>
    api.post<AuthResponse>("/auth/login", payload),

  me: () => api.get<MeResponse>("/auth/me"),
};
