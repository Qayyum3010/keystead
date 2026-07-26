import { createContext } from "react";
import type { Session } from "@supabase/supabase-js";

export type AppUser = {
  id: string;
  email: string;
  fullName: string;
  role: "landlord" | "property_manager" | "tenant";
};

export type AuthContextValue = {
  user: AppUser | null;
  session: Session | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  signup: (email: string, password: string, fullName: string) => Promise<void>;
};

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);
