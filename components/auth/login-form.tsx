"use client";

import { useActionState } from "react";
import Link from "next/link";
import { signIn, type AuthActionState } from "@/lib/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const initialState: AuthActionState = {};

export function LoginForm() {
  const [state, formAction, isPending] = useActionState(signIn, initialState);

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" placeholder="you@company.com" required />
        {state.fieldErrors?.email && (
          <p className="text-xs text-rust-500">{state.fieldErrors.email}</p>
        )}
      </div>
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <Label htmlFor="password">Password</Label>
          <Link
            href="/forgot-password"
            className="text-xs text-brass-600 dark:text-brass-300 hover:underline"
          >
            Forgot password?
          </Link>
        </div>
        <Input id="password" name="password" type="password" placeholder="••••••••" required />
        {state.fieldErrors?.password && (
          <p className="text-xs text-rust-500">{state.fieldErrors.password}</p>
        )}
      </div>
      {state.error && <p className="text-sm text-rust-500">{state.error}</p>}
      <Button type="submit" disabled={isPending} className="mt-2">
        {isPending ? "Signing in…" : "Sign in"}
      </Button>
      <p className="text-center text-sm text-[rgb(var(--fg-muted))]">
        Don&apos;t have an account?{" "}
        <Link href="/signup" className="text-brass-600 dark:text-brass-300 hover:underline">
          Sign up
        </Link>
      </p>
    </form>
  );
}
