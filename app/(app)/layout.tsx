import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/actions/auth";
import { AppShell } from "@/components/layout/app-shell";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  return <AppShell userEmail={user.email ?? null}>{children}</AppShell>;
}
