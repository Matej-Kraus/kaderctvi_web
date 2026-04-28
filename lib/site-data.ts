export type NavItem = {
  label: string;
  href: string;
};

export type Service = {
  title: string;
  description: string;
  priceFrom?: string;
};

export type PriceItem = {
  service: string;
  price: string;
};

export type GalleryItem = {
  src: string;
  alt: string;
};

export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Prices", href: "#prices" },
  { label: "Contact", href: "#contact" },
];

export const services: Service[] = [
  {
    title: "Dámský střih",
    description: "Precizní střih respektující tvar obličeje i styl klientky.",
    priceFrom: "od ... Kč",
  },
  {
    title: "Pánský střih",
    description: "Moderní i klasické střihy s důrazem na detail a čisté linie.",
    priceFrom: "od ... Kč",
  },
  {
    title: "Dětský střih",
    description: "Šetrný přístup, klidná atmosféra a pohodlné prostředí pro děti.",
    priceFrom: "od ... Kč",
  },
  {
    title: "Barvení vlasů",
    description: "Profesionální barvení pro přirozený i výrazný výsledný tón.",
    priceFrom: "od ... Kč",
  },
  {
    title: "Melír",
    description: "Jemné i kontrastní melírování pro svěží, hloubkový efekt vlasů.",
    priceFrom: "od ... Kč",
  },
  {
    title: "Foukaná a styling",
    description: "Lehký objem, elegantní finish a styling na míru příležitosti.",
    priceFrom: "od ... Kč",
  },
  {
    title: "Regenerace vlasů",
    description: "Hloubková péče pro posílení, lesk a zdravější vzhled vlasů.",
    priceFrom: "od ... Kč",
  },
  {
    title: "Společenské účesy",
    description: "Slavnostní účesy pro svatby, plesy i další výjimečné události.",
    priceFrom: "od ... Kč",
  },
];

export const benefits: string[] = [
  "Individuální přístup",
  "Moderní střihy a barvení",
  "Příjemné prostředí",
  "Pečlivá práce",
  "Lokální salon v Poniklé",
];

export const priceList: PriceItem[] = [
  { service: "Dámský střih", price: "od ... Kč" },
  { service: "Pánský střih", price: "od ... Kč" },
  { service: "Barvení", price: "od ... Kč" },
  { service: "Melír", price: "od ... Kč" },
  { service: "Styling", price: "od ... Kč" },
  { service: "Regenerace", price: "od ... Kč" },
];

export const galleryItems: GalleryItem[] = [
  {
    src: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80",
    alt: "Moderní dámský střih",
  },
  {
    src: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1200&q=80",
    alt: "Detail barvení vlasů",
  },
  {
    src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80",
    alt: "Atmosféra salonu",
  },
  {
    src: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=1200&q=80",
    alt: "Profesionální styling",
  },
];

export const contactInfo = {
  phone: "+420 ... ... ...",
  email: "info@kadernictvipelcova.cz",
  address: "Poniklá",
  openingHours: "Po-Pá: ... | So: ... | Ne: zavřeno",
};
