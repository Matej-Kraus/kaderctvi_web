"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { benefits } from "@/lib/site-data";
import { SectionHeading } from "./section-heading";

export function Benefits() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Proč právě my"
          title="Spojení profesionální péče a příjemné atmosféry"
          centered
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-[#fffaf4] px-5 py-4 text-zinc-800"
            >
              <span className="inline-flex rounded-full bg-zinc-900 p-1 text-white">
                <Check size={14} />
              </span>
              <p className="text-sm font-medium sm:text-base">{benefit}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
