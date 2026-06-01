import { api } from "./client";

export interface UpdateProfilePayload {
  fullName: string;
  education: string;
  skills: string[];
  profileImage?: string;
}

export interface ChangePasswordPayload {
  currentPassword: string;
  newPassword: string;
}

export const userService = {
  updateProfile: (payload: UpdateProfilePayload) =>
    api.put<{ success: boolean; message: string; data: { user: unknown } }>(
      "/users/profile",
      payload
    ),

  changePassword: (payload: ChangePasswordPayload) =>
    api.put<{ success: boolean; message: string }>(
      "/users/change-password",
      payload
    ),

  deleteAccount: () =>
    api.delete<{ success: boolean; message: string }>("/users/account"),
};
