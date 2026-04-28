import { priceList } from "@/lib/site-data";
import { SectionHeading } from "./section-heading";

export function Prices() {
  return (
    <section id="prices" className="bg-[#fffdf9] py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Ceník"
          title="Transparentní ceny za kvalitní péči"
          description="Přesná cena se odvíjí od délky a hustoty vlasů. Rádi vám vše upřesníme při konzultaci."
          centered
        />

        <div className="mt-12 overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm">
          {priceList.map((item) => (
            <div
              key={item.service}
              className="flex items-center justify-between border-b border-zinc-100 px-6 py-5 last:border-b-0"
            >
              <span className="text-sm font-medium text-zinc-800 sm:text-base">{item.service}</span>
              <span className="text-sm font-semibold text-zinc-950 sm:text-base">{item.price}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
