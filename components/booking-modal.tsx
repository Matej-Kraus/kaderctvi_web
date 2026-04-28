"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { FormEvent, useState } from "react";

type BookingModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSent(true);
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 22, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <h3 className="text-2xl font-semibold text-zinc-950">Rezervace termínu</h3>
                <p className="mt-2 text-sm text-zinc-600">
                  Vyplňte základní údaje a ozveme se vám s potvrzením.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsSent(false);
                  onClose();
                }}
                className="rounded-full border border-zinc-200 p-2 text-zinc-700 hover:bg-zinc-50"
                aria-label="Zavřít rezervační formulář"
              >
                <X size={18} />
              </button>
            </div>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <label className="block text-sm font-medium text-zinc-700">
                Jméno
                <input
                  type="text"
                  className="mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-zinc-900 outline-none focus:border-zinc-400"
                  placeholder="Vaše jméno"
                />
              </label>
              <label className="block text-sm font-medium text-zinc-700">
                Telefon
                <input
                  type="tel"
                  className="mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-zinc-900 outline-none focus:border-zinc-400"
                  placeholder="+420 ..."
                />
              </label>
              <label className="block text-sm font-medium text-zinc-700">
                Zpráva
                <textarea
                  rows={4}
                  className="mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-zinc-900 outline-none focus:border-zinc-400"
                  placeholder="Preferovaný termín nebo služba"
                />
              </label>
              <button
                type="submit"
                className="w-full rounded-full bg-zinc-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800"
              >
                Odeslat rezervaci
              </button>
              {isSent ? <p className="text-sm text-emerald-700">Děkujeme, brzy vás kontaktujeme.</p> : null}
            </form>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
