import type { Metadata } from "next";
import { SignupForm } from "@/components/auth/signup-form";

export const metadata: Metadata = { title: "Sign up — Asset Registry" };

export default function SignupPage() {
  return <SignupForm />;
}
