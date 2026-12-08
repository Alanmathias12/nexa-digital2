import "server-only";
import { createClient } from "@/lib/supabase/server";
import { site } from "@/lib/site";

export type Product = {
  id: string; slug: string; title: string; description: string | null;
  category: string; price_cents: number; format: string | null;
};

const COLUMNS = "id, slug, title, description, category, price_cents, format";

export const categoryLabel = (slug: string) => site.categories.find((c) => c.slug === slug)?.title ?? slug;

/** A RLS garante que só produtos publicados chegam ao público. */
export async function getPublishedProducts(category?: string): Promise<Product[]> {
  const supabase = await createClient();
  let query = supabase.from("products").select(COLUMNS).eq("is_published", true).order("created_at", { ascending: false });
  if (category) query = query.eq("category", category);
  const { data } = await query;
  return (data as Product[] | null) ?? [];
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const supabase = await createClient();
  const { data } = await supabase.from("products").select(COLUMNS).eq("slug", slug).eq("is_published", true).maybeSingle();
  return (data as Product | null) ?? null;
}
