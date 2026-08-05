"use client";

import { useActionState } from "react";
import Link from "next/link";
import { MailCheck } from "lucide-react";
import { signUp, type AuthActionState } from "@/lib/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const initialState: AuthActionState = {};

export function SignupForm() {
  const [state, formAction, isPending] = useActionState(signUp, initialState);

  if (state.needsEmailConfirmation) {
    return (
      <div className="flex flex-col items-center gap-3 text-center">
        <MailCheck className="h-10 w-10 text-teal-500" />
        <h2 className="font-display text-lg font-semibold">Check your inbox</h2>
        <p className="text-sm text-[rgb(var(--fg-muted))]">
          We sent a confirmation link to your email. Confirm your address to
          finish creating your account.
        </p>
        <Link href="/login" className="text-sm text-brass-600 dark:text-brass-300 hover:underline">
          Back to sign in
        </Link>
      </div>
    );
  }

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
        <Label htmlFor="password">Password</Label>
        <Input id="password" name="password" type="password" placeholder="At least 8 characters" required />
        {state.fieldErrors?.password && (
          <p className="text-xs text-rust-500">{state.fieldErrors.password}</p>
        )}
      </div>
      {state.error && <p className="text-sm text-rust-500">{state.error}</p>}
      <Button type="submit" disabled={isPending} className="mt-2">
        {isPending ? "Creating account…" : "Create account"}
      </Button>
      <p className="text-center text-sm text-[rgb(var(--fg-muted))]">
        Already have an account?{" "}
        <Link href="/login" className="text-brass-600 dark:text-brass-300 hover:underline">
          Sign in
        </Link>
      </p>
    </form>
  );
}
