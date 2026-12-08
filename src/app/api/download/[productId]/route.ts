import { NextResponse } from "next/server";
import { createClient, createServiceClient } from "@/lib/supabase/server";

export async function GET(_: Request, { params }: { params: Promise<{ productId: string }> }) {
  const { productId } = await params;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Faça login." }, { status: 401 });

  // Precisa ter acesso ativo (RLS já limita às linhas do próprio usuário).
  const { data: access } = await supabase.from("entitlements").select("id").eq("product_id", productId).is("revoked_at", null).maybeSingle();
  if (!access) return NextResponse.json({ error: "Você não tem acesso a este produto." }, { status: 403 });

  const db = createServiceClient();
  const { data: product } = await db.from("products").select("file_path").eq("id", productId).maybeSingle();
  if (!product?.file_path) return NextResponse.json({ error: "Arquivo ainda não disponível." }, { status: 404 });

  // Link temporário de 60 segundos; o bucket continua privado.
  const { data: signed } = await db.storage.from("products-private").createSignedUrl(product.file_path, 60, { download: true });
  if (!signed) return NextResponse.json({ error: "Não foi possível gerar o download." }, { status: 500 });
  return NextResponse.redirect(signed.signedUrl);
}
