"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

/* ── validation schemas ── */

const AuthSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters."),
});

export type AuthState = {
  errors?: { email?: string[]; password?: string[] };
  message?: string;
} | undefined;

/* ── signup ── */

export async function signup(
  _prevState: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const validated = AuthSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!validated.success) {
    return { errors: validated.error.flatten().fieldErrors };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    email: validated.data.email,
    password: validated.data.password,
  });

  if (error) {
    return { message: error.message };
  }

  redirect("/onboarding");
}

/* ── login ── */

export async function login(
  _prevState: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const validated = AuthSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!validated.success) {
    return { errors: validated.error.flatten().fieldErrors };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: validated.data.email,
    password: validated.data.password,
  });

  if (error) {
    return { message: error.message };
  }

  redirect("/dashboard");
}

/* ── logout ── */

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}
