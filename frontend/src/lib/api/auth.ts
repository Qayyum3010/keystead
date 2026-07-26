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

export { ApiError };
