"use client";

import { motion } from "framer-motion";
import {
  Brush,
  Droplets,
  HeartHandshake,
  Scissors,
  Sparkles,
  Star,
  UserRound,
  WandSparkles,
} from "lucide-react";
import { services } from "@/lib/site-data";
import { SectionHeading } from "./section-heading";

const icons = [
  Scissors,
  UserRound,
  HeartHandshake,
  Droplets,
  Sparkles,
  Brush,
  Star,
  WandSparkles,
];

export function Services() {
  return (
    <section id="services" className="bg-[#fffdf9] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Služby"
          title="Profesionální služby pro zdravé a krásné vlasy"
          description="Každá návštěva začíná konzultací, aby výsledek přesně odpovídal vašemu stylu i představě."
          centered
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = icons[index % icons.length];
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                className="rounded-3xl border border-zinc-200/60 bg-white p-6 shadow-sm shadow-zinc-200/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-zinc-200/70"
              >
                <span className="mb-4 inline-flex rounded-2xl bg-rose-50 p-3 text-zinc-900">
                  <Icon size={20} />
                </span>
                <h3 className="text-lg font-semibold text-zinc-950">{service.title}</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-600">{service.description}</p>
                <p className="mt-4 text-sm font-semibold text-zinc-800">{service.priceFrom}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
