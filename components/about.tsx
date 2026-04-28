import Image from "next/image";
import { SectionHeading } from "./section-heading";

export function About() {
  return (
    <section id="about" className="bg-[#f8f1e8] py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
        <div>
          <SectionHeading
            eyebrow="O salonu"
            title="Lokální kadeřnictví v Poniklé s osobním přístupem"
            description="V Kadeřnictví Pelcová kombinujeme pečlivou konzultaci, moderní techniky a přátelskou atmosféru. Naším cílem je, abyste odcházeli nejen spokojeni s výsledkem, ale i příjemným zážitkem."
          />
          <ul className="mt-8 space-y-3 text-sm leading-7 text-zinc-700 sm:text-base">
            <li>- individuální péče o každého klienta</li>
            <li>- moderní střihové i barvicí postupy</li>
            <li>- klidné prostředí a profesionální servis</li>
          </ul>
        </div>
        <div className="relative h-[360px] overflow-hidden rounded-3xl shadow-xl shadow-zinc-300/40">
          <Image
            src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80"
            alt="Interiér salonu"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
