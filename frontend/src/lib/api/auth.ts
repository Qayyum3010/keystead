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

export interface ResendVerificationResponse {
  message: string;
  alreadyVerified?: boolean;
}

export function resendVerification() {
  return apiClient.post<ResendVerificationResponse>("/auth/verify-email/resend");
}

export interface VerificationStatusResponse {
  emailVerified: boolean;
}

export function checkVerificationStatus() {
  return apiClient.get<VerificationStatusResponse>("/auth/verify-email/status");
}

export interface AcceptInvitePayload {
  email: string;
  password: string;
}

export interface AcceptInviteResponse {
  accessToken: string;
  refreshToken: string;
  user: { id: string; email: string; fullName: string; role: string };
}

export function acceptInvite(payload: AcceptInvitePayload) {
  return apiClient.post<AcceptInviteResponse>("/auth/accept-invite", payload);
}

export interface UpdateProfilePayload {
  fullName?: string;
  phone?: string;
}

export interface UpdateProfileResponse {
  user: {
    id: string;
    email: string;
    fullName: string;
    phone: string | null;
    role: string;
  };
}

export function updateProfile(payload: {
  fullName?: string;
  phone?: string;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
}) {
  return apiClient.patch<{ user: Record<string, unknown> }>("/auth/me", payload);
}

export function changePassword(newPassword: string) {
  return apiClient.post<{ message: string }>("/auth/change-password", { newPassword });
}

export { ApiError };
