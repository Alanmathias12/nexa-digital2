"use server";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

export type FormState = { error?: string; message?: string };

const email = z.string().trim().email("Informe um e-mail válido.");
const password = z.string().min(8, "A senha precisa ter pelo menos 8 caracteres.");

export async function signIn(_: FormState, form: FormData): Promise<FormState> {
  const parsed = z.object({ email, password }).safeParse(Object.fromEntries(form));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) return { error: "E-mail ou senha incorretos." };
  redirect("/membros");
}

export async function signUp(_: FormState, form: FormData): Promise<FormState> {
  const parsed = z.object({ name: z.string().trim().min(2, "Informe seu nome."), email, password }).safeParse(Object.fromEntries(form));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: {
      data: { full_name: parsed.data.name },
      emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback`,
    },
  });
  if (error) return { error: "Não foi possível criar a conta. Verifique os dados e tente novamente." };
  if (data.session) redirect("/membros");
  return { message: "Conta criada. Enviamos um e-mail de confirmação: abra o link para ativar o acesso." };
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}
