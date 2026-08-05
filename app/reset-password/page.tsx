import type { Metadata } from "next";
import Link from "next/link";
import { getCurrentUser } from "@/lib/actions/auth";
import { ResetPasswordForm } from "@/components/auth/reset-password-form";

export const metadata: Metadata = { title: "Reset Password — Asset Registry" };

export default async function ResetPasswordPage() {
  // Deliberately outside the (auth) route group: clicking a recovery link
  // signs the visitor into a short-lived recovery session, and the (auth)
  // layout would otherwise immediately redirect a "signed in" user away
  // from this page before they can set a new password.
  const user = await getCurrentUser();

  return (
    <div className="flex min-h-screen items-center justify-center bg-[rgb(var(--bg-subtle))] px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <div className="asset-tag mx-auto mb-3 inline-flex text-brass-600 dark:text-brass-300">
            ASSET·REGISTRY
          </div>
          <h1 className="font-display text-2xl font-semibold">Reset Password</h1>
        </div>
        <div className="card p-6">
          {user ? (
            <ResetPasswordForm />
          ) : (
            <div className="flex flex-col items-center gap-3 text-center">
              <p className="text-sm text-[rgb(var(--fg-muted))]">
                This reset link is invalid or has expired. Request a new one
                to continue.
              </p>
              <Link
                href="/forgot-password"
                className="text-sm text-brass-600 dark:text-brass-300 hover:underline"
              >
                Request a new link
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
