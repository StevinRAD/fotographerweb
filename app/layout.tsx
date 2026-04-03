import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Surya Photography — Fotografer Profesional Jakarta",
  description:
    "Studio fotografi profesional untuk pernikahan, potret, komersial, dan acara. Abadikan momen berharga Anda bersama Surya Photography dengan kualitas terbaik.",
  keywords: [
    "fotografer jakarta",
    "fotografi pernikahan",
    "fotografer profesional",
    "studio foto",
    "wedding photography",
    "portrait photography",
    "surya photography",
  ],
  openGraph: {
    title: "Surya Photography — Fotografer Profesional",
    description:
      "Abadikan momen berharga Anda bersama Surya Photography. Layanan fotografi profesional untuk pernikahan, potret, dan acara.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${playfair.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-[#0f0f1e] text-[#f5f0e8]">
        {children}
      </body>
    </html>
  );
}
