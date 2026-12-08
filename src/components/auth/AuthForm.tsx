"use client";
import Link from "next/link";
import { useActionState } from "react";
import type { FormState } from "@/app/auth/actions";

type Props = { mode: "login" | "signup"; action: (s: FormState, f: FormData) => Promise<FormState> };

const input = "mt-1.5 w-full rounded-xl border border-line bg-ink-900 px-4 py-3 text-base text-white placeholder:text-white/30 focus:border-violet-nexa focus:outline-none focus:ring-2 focus:ring-violet-nexa/40";

export function AuthForm({ mode, action }: Props) {
  const [state, formAction, pending] = useActionState(action, {} as FormState);
  const signup = mode === "signup";
  return (
    <form action={formAction} className="w-full max-w-sm space-y-5 rounded-3xl border border-line bg-ink-800/70 p-6 shadow-glow">
      <h1 className="font-display text-2xl font-semibold text-white">{signup ? "Criar conta" : "Entrar"}</h1>
      {signup && (
        <label className="block text-sm text-white/80">Nome
          <input name="name" autoComplete="name" required className={input} />
        </label>
      )}
      <label className="block text-sm text-white/80">E-mail
        <input name="email" type="email" autoComplete="email" required className={input} />
      </label>
      <label className="block text-sm text-white/80">Senha
        <input name="password" type="password" autoComplete={signup ? "new-password" : "current-password"} minLength={8} required className={input} />
      </label>
      {state.error && <p role="alert" className="text-sm text-red-300">{state.error}</p>}
      {state.message && <p role="status" className="text-sm text-emerald-300">{state.message}</p>}
      <button disabled={pending} className="min-h-12 w-full rounded-xl bg-nexa-gradient text-sm font-semibold text-white shadow-glow disabled:opacity-60">
        {pending ? "Aguarde..." : signup ? "Criar conta" : "Entrar"}
      </button>
      <p className="text-center text-sm text-white/55">
        {signup ? "Já tem conta? " : "Ainda não tem conta? "}
        <Link href={signup ? "/entrar" : "/cadastro"} className="text-white underline underline-offset-4">{signup ? "Entrar" : "Criar conta"}</Link>
      </p>
    </form>
  );
}
