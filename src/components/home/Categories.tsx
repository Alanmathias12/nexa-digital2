import Link from "next/link";
import { site } from "@/lib/site";

export function Categories() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">O que você encontra na NEXA</h2>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {site.categories.map((c) => (
          <li key={c.slug}>
            <Link href={`/produtos?categoria=${c.slug}`} className="block h-full rounded-2xl border border-line bg-ink-900 p-5 transition hover:border-violet-nexa/50 hover:bg-ink-800">
              <h3 className="font-display text-lg font-medium text-white">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">{c.text}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
