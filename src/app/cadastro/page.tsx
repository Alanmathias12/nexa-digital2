import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { AuthForm } from "@/components/auth/AuthForm";
import { signUp } from "@/app/auth/actions";

export const metadata: Metadata = { title: "Criar conta" };

export default function SignupPage() {
  return (<><Header /><main className="grid place-items-center px-5 py-16"><AuthForm mode="signup" action={signUp} /></main></>);
}
