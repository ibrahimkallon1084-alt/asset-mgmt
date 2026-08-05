import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/actions/auth";

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();
  if (user) redirect("/");

  return (
    <div className="flex min-h-screen items-center justify-center bg-[rgb(var(--bg-subtle))] px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <div className="asset-tag mx-auto mb-3 inline-flex text-brass-600 dark:text-brass-300">
            ASSET·REGISTRY
          </div>
          <h1 className="font-display text-2xl font-semibold">
            Asset Registry
          </h1>
        </div>
        <div className="card p-6">{children}</div>
      </div>
    </div>
  );
}
