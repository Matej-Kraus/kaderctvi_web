"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { navItems } from "@/lib/site-data";
import { PremiumButton } from "./premium-button";

type NavbarProps = {
  onOpenBooking: () => void;
};

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/40 bg-[#fbf7f2]/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#home" className="text-lg font-semibold tracking-tight text-zinc-950">
          Kadeřnictví Pelcová
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-sm text-zinc-700 transition-colors hover:text-zinc-950"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <PremiumButton onClick={onOpenBooking}>Book an Appointment</PremiumButton>
        </div>

        <button
          type="button"
          className="rounded-full border border-zinc-200 p-2 text-zinc-900 md:hidden"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Otevřít menu"
        >
          {isOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="border-t border-zinc-200/70 bg-white/95 px-4 py-5 md:hidden"
          >
            <ul className="space-y-4">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="block text-sm text-zinc-700"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-5">
              <PremiumButton
                onClick={() => {
                  onOpenBooking();
                  setIsOpen(false);
                }}
              >
                Book an Appointment
              </PremiumButton>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
