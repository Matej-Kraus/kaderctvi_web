import { navItems } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white py-10">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <p className="text-lg font-semibold text-zinc-950">Kadeřnictví Pelcová Poniklá</p>
          <p className="mt-2 text-sm text-zinc-600">Moderní péče o vlasy v příjemném prostředí.</p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-500">
            Rychlé odkazy
          </p>
          <div className="mt-3 flex flex-wrap gap-3 text-sm text-zinc-700">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-zinc-950">
                {item.label}
              </a>
            ))}
          </div>
        </div>
        <div className="text-sm text-zinc-700">
          <p>Poniklá</p>
          <p className="mt-2">Telefon: +420 ... ... ...</p>
          <p>Email: info@kadernictvipelcova.cz</p>
        </div>
      </div>
      <p className="mt-8 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} Kadeřnictví Pelcová Poniklá. Všechna práva vyhrazena.
      </p>
    </footer>
  );
}
