import Link from "next/link";
import { categoryLabel, type Product } from "@/lib/products";
import { formatBRL } from "@/lib/format";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/produtos/${product.slug}`} className="flex h-full flex-col rounded-2xl border border-line bg-ink-900 p-5 transition hover:border-violet-nexa/50 hover:bg-ink-800">
      <p className="text-xs text-white/50">{categoryLabel(product.category)}{product.format ? ` · ${product.format}` : ""}</p>
      <h3 className="mt-3 font-display text-lg font-medium leading-snug text-white">{product.title}</h3>
      {product.description && <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-white/55">{product.description}</p>}
      <p className="mt-auto pt-6 font-display text-xl font-semibold text-white">{formatBRL(product.price_cents)}</p>
    </Link>
  );
}
