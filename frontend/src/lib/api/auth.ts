import { apiClient, ApiError } from "@/lib/apiClient";

export interface SignupPayload {
  email: string;
  password: string;
  fullName: string;
}

export interface SignupResponse {
  id: string;
  email: string;
  fullName: string;
  role: string;
}

export function signup(payload: SignupPayload) {
  return apiClient.post<SignupResponse>("/auth/signup", payload);
}

export interface ForgotPasswordPayload {
  email: string;
}

export function forgotPassword(payload: ForgotPasswordPayload) {
  return apiClient.post<{ message: string }>("/auth/forgot-password", payload);
}

export interface ResetPasswordPayload {
  accessToken: string;
  newPassword: string;
}

export function resetPassword(payload: ResetPasswordPayload) {
  return apiClient.post<{ message: string }>("/auth/reset-password", payload);
}

export { ApiError };
