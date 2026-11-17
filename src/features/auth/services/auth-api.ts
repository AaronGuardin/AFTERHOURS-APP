import axios from "axios";

import { apiClient } from "@/lib/api-client";

import type { SignInValues, SignUpValues } from "../schemas/auth.schema";
import type { AuthResponse, AuthUser } from "../types/auth.types";

export async function signUp(values: SignUpValues) {
  const { data } = await apiClient.post<AuthResponse>("/auth/sign-up", values);
  return data.user;
}

export async function signIn(values: SignInValues) {
  const { data } = await apiClient.post<AuthResponse>("/auth/login", values);
  return data.user;
}

export async function signOut() {
  await apiClient.delete("/auth/logout");
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  try {
    const { data } = await apiClient.get<AuthResponse>("/auth/me");
    return data.user;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401)
      return null;
    throw error;
  }
}

export function getAuthErrorMessage(error: unknown) {
  if (axios.isAxiosError<{ error?: string }>(error)) {
    return (
      error.response?.data?.error ?? "Could not connect to the account service."
    );
  }
  return "Something went wrong. Please try again.";
}
