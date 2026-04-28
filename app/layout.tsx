import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kadeřnictví Pelcová Poniklá | Moderní péče o vlasy",
  description:
    "Kadeřnictví Pelcová v Poniklé nabízí moderní střihy, barvení a individuální péči o vlasy v příjemném prostředí.",
  keywords: [
    "kadeřnictví Poniklá",
    "dámský střih",
    "barvení vlasů",
    "melír",
    "kadeřnictví Pelcová",
  ],
  openGraph: {
    title: "Kadeřnictví Pelcová Poniklá",
    description: "Moderní péče o vlasy v příjemném prostředí.",
    locale: "cs_CZ",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="cs"
      className={`${inter.variable} ${playfairDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
