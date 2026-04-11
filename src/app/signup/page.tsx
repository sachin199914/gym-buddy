"use client";

import Link from "next/link";
import { useActionState } from "react";
import { signup, type AuthState } from "@/app/actions/auth";

export default function SignupPage() {
  const [state, action, pending] = useActionState<AuthState, FormData>(
    signup,
    undefined,
  );

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="auth-card">
        <div className="mb-8 text-center">
          <p className="eyebrow">Get started</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-[-0.06em]">
            Create your account
          </h1>
          <p className="mt-3 text-sm text-[var(--muted)]">
            Sign up to get your personalized workout plan.
          </p>
        </div>

        <form action={action} className="flex flex-col gap-5">
          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              className="form-input"
            />
            {state?.errors?.email && (
              <p className="form-error">{state.errors.email[0]}</p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              minLength={6}
              autoComplete="new-password"
              placeholder="At least 6 characters"
              className="form-input"
            />
            {state?.errors?.password && (
              <p className="form-error">{state.errors.password[0]}</p>
            )}
          </div>

          {state?.message && (
            <div className="form-message">{state.message}</div>
          )}

          <button
            id="signup-submit"
            type="submit"
            disabled={pending}
            className="btn-primary mt-2"
          >
            {pending ? "Creating account…" : "Sign Up"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[var(--muted)]">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-[var(--accent)] hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </main>
  );
}
