import Link from "next/link";
import { GASES } from "@/lib/gases";

/** Блок посилань на сторінки газів (для головної та каталогу). */
export function GasLinks({ title = "Гази в балонах" }: { title?: string }) {
  const sorted = [...GASES].sort((a, b) => Number(b.priority) - Number(a.priority));
  return (
    <section className="rounded-xl border border-line bg-white p-5">
      <h2 className="mb-1 text-lg font-extrabold">{title}</h2>
      <p className="mb-4 text-sm text-ink-muted">Продаж, заправка й обмін балонів, доставка по Харкову та області</p>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {sorted.map((g) => (
          <Link
            key={g.slug}
            href={`/gazy/${g.slug}`}
            className="rounded-lg border border-line bg-brand-soft px-3.5 py-3 text-[15px] font-bold transition-colors hover:border-brand hover:text-brand"
          >
            {g.name} →
          </Link>
        ))}
      </div>
    </section>
  );
}
