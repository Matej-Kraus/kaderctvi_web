"use client";

import { FormEvent, useState } from "react";
import { contactInfo } from "@/lib/site-data";
import { SectionHeading } from "./section-heading";

export function Contact() {
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSent(true);
  };

  return (
    <section id="contact" className="bg-[#fffdf9] py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <SectionHeading
            eyebrow="Kontakt"
            title="Spojte se s námi"
            description="Rádi odpovíme na dotazy, pomůžeme s výběrem služby a najdeme vhodný termín."
          />
          <div className="mt-8 space-y-4 text-sm text-zinc-700 sm:text-base">
            <p>
              <strong>Telefon:</strong> {contactInfo.phone}
            </p>
            <p>
              <strong>Email:</strong> {contactInfo.email}
            </p>
            <p>
              <strong>Adresa:</strong> {contactInfo.address}
            </p>
            <p>
              <strong>Otevírací doba:</strong> {contactInfo.openingHours}
            </p>
          </div>
          <div className="mt-8 rounded-3xl border border-dashed border-zinc-300 bg-white p-6 text-sm text-zinc-500">
            [ Mapa salonu - placeholder ]
          </div>
        </div>

        <form
          className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8"
          onSubmit={handleSubmit}
        >
          <h3 className="text-xl font-semibold text-zinc-950">Rychlý kontaktní formulář</h3>
          <div className="mt-6 space-y-4">
            <label className="block text-sm font-medium text-zinc-700">
              Jméno
              <input
                type="text"
                className="mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-zinc-900 outline-none transition focus:border-zinc-400"
                placeholder="Vaše jméno"
              />
            </label>
            <label className="block text-sm font-medium text-zinc-700">
              Telefon
              <input
                type="tel"
                className="mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-zinc-900 outline-none transition focus:border-zinc-400"
                placeholder="+420 ..."
              />
            </label>
            <label className="block text-sm font-medium text-zinc-700">
              Zpráva
              <textarea
                rows={4}
                className="mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-zinc-900 outline-none transition focus:border-zinc-400"
                placeholder="Jak vám můžeme pomoci?"
              />
            </label>
          </div>
          <button
            type="submit"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800"
          >
            Odeslat
          </button>
          {isSent ? <p className="mt-3 text-sm text-emerald-700">Děkujeme, ozveme se vám.</p> : null}
        </form>
      </div>
    </section>
  );
}
