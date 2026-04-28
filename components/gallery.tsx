"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { galleryItems } from "@/lib/site-data";
import { SectionHeading } from "./section-heading";

export function Gallery() {
  return (
    <section id="gallery" className="bg-[#f7efe6] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Galerie"
          title="Ukázky práce a atmosféry salonu"
          description="Střihy, barvení i detailní záběry, které vystihují náš styl i pečlivost."
          centered
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {galleryItems.map((item, index) => (
            <motion.figure
              key={item.src}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
              className="group relative h-72 overflow-hidden rounded-3xl"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-80" />
              <figcaption className="absolute bottom-4 left-4 text-sm font-medium text-white">
                {item.alt}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
