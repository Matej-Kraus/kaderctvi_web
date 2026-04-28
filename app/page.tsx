"use client";

import { useState } from "react";
import { About } from "@/components/about";
import { Benefits } from "@/components/benefits";
import { BookingCta } from "@/components/booking-cta";
import { BookingModal } from "@/components/booking-modal";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { Gallery } from "@/components/gallery";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { Prices } from "@/components/prices";
import { Services } from "@/components/services";

export default function Home() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <div className="bg-[#fffdf9] text-zinc-900">
      <Navbar onOpenBooking={() => setIsBookingOpen(true)} />
      <main>
        <Hero onOpenBooking={() => setIsBookingOpen(true)} />
        <Services />
        <About />
        <Benefits />
        <Prices />
        <Gallery />
        <BookingCta onOpenBooking={() => setIsBookingOpen(true)} />
        <Contact />
      </main>
      <Footer />
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </div>
  );
}
