import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { AuthForm } from "@/components/auth/AuthForm";
import { signIn } from "@/app/auth/actions";

export const metadata: Metadata = { title: "Entrar" };

export default function LoginPage() {
  return (<><Header /><main className="grid place-items-center px-5 py-16"><AuthForm mode="login" action={signIn} /></main></>);
}
