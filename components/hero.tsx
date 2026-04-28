"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { PremiumButton } from "./premium-button";

type HeroProps = {
  onOpenBooking: () => void;
};

export function Hero({ onOpenBooking }: HeroProps) {
  return (
    <section id="home" className="relative isolate overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1800&q=80"
        alt="Moderní salon"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/45 to-black/25" />
      <div className="relative mx-auto max-w-6xl px-4 py-28 sm:px-6 sm:py-36 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.24em] text-amber-100/90">
            Prémiová péče o vlasy
          </p>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-6xl">
            Kadeřnictví Pelcová Poniklá
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-100">
            Moderní péče o vlasy v příjemném prostředí.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <PremiumButton onClick={onOpenBooking}>Book an Appointment</PremiumButton>
            <PremiumButton href="#services" variant="secondary">
              View Services
            </PremiumButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
