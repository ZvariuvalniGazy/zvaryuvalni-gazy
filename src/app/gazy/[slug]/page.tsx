import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactBar } from "@/components/ContactBar";
import { ProductTable } from "@/components/ProductTable";
import { SITE_URL } from "@/lib/company";
import { GASES, getGas, productMatchesGas } from "@/lib/gases";
import { getProducts } from "@/lib/products";

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return GASES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const gas = getGas((await params).slug);
  if (!gas) return {};
  return {
    title: gas.title,
    description: gas.description,
    alternates: { canonical: `/gazy/${gas.slug}` },
    openGraph: { title: gas.title, description: gas.description, url: `${SITE_URL}/gazy/${gas.slug}`, type: "website" },
  };
}

export default async function GasPage({ params }: Props) {
  const gas = getGas((await params).slug);
  if (!gas) notFound();

  const products = (await getProducts()).filter((p) => p.category === "gases" && productMatchesGas(gas, p.name));
  const others = GASES.filter((g) => g.slug !== gas.slug);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: gas.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <main className="mx-auto max-w-6xl px-5 pb-4">
      <nav className="mt-6 text-[13px] text-ink-muted">
        <Link href="/" className="hover:text-brand">
          Головна
        </Link>{" "}
        /{" "}
        <Link href="/catalog?category=gases" className="hover:text-brand">
          Гази
        </Link>{" "}
        / {gas.name}
      </nav>

      <h1 className="mb-4 mt-3 max-w-3xl text-[clamp(26px,4vw,36px)] font-extrabold leading-tight tracking-tight">{gas.h1}</h1>
      <p className="max-w-3xl text-[16px] leading-relaxed text-ink-muted">{gas.intro}</p>

      <div className="mt-6">
        <ContactBar />
      </div>

      <section className="mt-8">
        {products.length > 0 ? (
          <ProductTable products={products} title={`${gas.name}: ціни та наявність`} />
        ) : (
          <div className="rounded-xl border border-line bg-white px-5 py-6">
            <h2 className="text-[17px] font-bold">{gas.name}: ціни та наявність</h2>
            <p className="mt-2 text-ink-muted">Актуальну ціну та наявність уточнюйте телефоном або в Telegram — відповімо швидко.</p>
          </div>
        )}
      </section>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <section className="rounded-xl border border-line bg-white p-5">
          <h2 className="mb-3 text-lg font-extrabold">Де використовують</h2>
          <ul className="list-disc space-y-1.5 pl-5 text-[15px]">
            {gas.uses.map((u) => (
              <li key={u}>{u}</li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-line bg-white p-5">
          <h2 className="mb-3 text-lg font-extrabold">Що ми пропонуємо</h2>
          <ul className="list-disc space-y-1.5 pl-5 text-[15px]">
            <li>
              <b>Продаж</b> — {gas.slug === "helii" ? "гелій" : gas.name.toLowerCase()} у балонах
            </li>
            <li>
              <b>Заправка</b> ваших балонів
            </li>
            <li>
              <b>Обмін</b> порожнього балона на повний
            </li>
            <li>
              <b>Доставка</b> по Харкову та Харківській області
            </li>
          </ul>
        </section>
      </div>

      {gas.extra && (
        <section className="mt-5 rounded-xl border border-brand bg-brand-soft p-5">
          <h2 className="mb-3 text-lg font-extrabold">{gas.extra.title}</h2>
          <ul className="list-disc space-y-1.5 pl-5 text-[15px]">
            {gas.extra.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-8">
        <h2 className="mb-4 text-xl font-extrabold">Часті запитання</h2>
        <div className="space-y-3">
          {gas.faq.map((f) => (
            <details key={f.q} className="group rounded-xl border border-line bg-white p-4">
              <summary className="cursor-pointer list-none font-bold marker:hidden">
                {f.q}
                <span className="float-right text-brand transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-2 text-[15px] text-ink-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="mb-3 text-lg font-extrabold">Інші гази</h2>
        <div className="flex flex-wrap gap-2">
          {others.map((g) => (
            <Link
              key={g.slug}
              href={`/gazy/${g.slug}`}
              className="rounded-lg border border-line bg-white px-3.5 py-2 text-sm font-semibold hover:border-brand hover:text-brand"
            >
              {g.name}
            </Link>
          ))}
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </main>
  );
}
