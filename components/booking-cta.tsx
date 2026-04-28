import { PremiumButton } from "./premium-button";

type BookingCtaProps = {
  onOpenBooking: () => void;
};

export function BookingCta({ onOpenBooking }: BookingCtaProps) {
  return (
    <section className="bg-zinc-950 py-20 text-white sm:py-24">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-amber-200">
          Rezervace
        </p>
        <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl">
          Dopřejte svým vlasům péči, kterou si zaslouží
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-zinc-300">
          Vyberte si termín a nechte se hýčkat profesionálním přístupem v klidném a moderním
          prostředí.
        </p>
        <div className="mt-9">
          <PremiumButton onClick={onOpenBooking}>Book an Appointment</PremiumButton>
        </div>
      </div>
    </section>
  );
}
