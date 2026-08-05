"use client";

import { useActionState } from "react";
import Link from "next/link";
import { MailCheck } from "lucide-react";
import { requestPasswordReset, type AuthActionState } from "@/lib/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const initialState: AuthActionState = {};

export function ForgotPasswordForm() {
  const [state, formAction, isPending] = useActionState(
    requestPasswordReset,
    initialState,
  );

  if (state.success) {
    return (
      <div className="flex flex-col items-center gap-3 text-center">
        <MailCheck className="h-10 w-10 text-teal-500" />
        <h2 className="font-display text-lg font-semibold">Check your inbox</h2>
        <p className="text-sm text-[rgb(var(--fg-muted))]">
          If an account exists for that email, we&apos;ve sent a link to
          reset your password. The link expires after a short time.
        </p>
        <Link href="/login" className="text-sm text-brass-600 dark:text-brass-300 hover:underline">
          Back to sign in
        </Link>
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <p className="text-sm text-[rgb(var(--fg-muted))]">
        Enter the email on your account and we&apos;ll send you a link to
        reset your password.
      </p>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" placeholder="you@company.com" required />
        {state.fieldErrors?.email && (
          <p className="text-xs text-rust-500">{state.fieldErrors.email}</p>
        )}
      </div>
      {state.error && <p className="text-sm text-rust-500">{state.error}</p>}
      <Button type="submit" disabled={isPending} className="mt-2">
        {isPending ? "Sending…" : "Send reset link"}
      </Button>
      <p className="text-center text-sm text-[rgb(var(--fg-muted))]">
        <Link href="/login" className="text-brass-600 dark:text-brass-300 hover:underline">
          Back to sign in
        </Link>
      </p>
    </form>
  );
}
