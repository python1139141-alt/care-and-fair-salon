import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { generalWhatsapp, salon } from "@/data/salon";
import "./globals.css";

const display = Fraunces({ subsets: ["latin"], variable: "--font-display", style: ["normal", "italic"] });
const body = Manrope({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: `${salon.name} | Ladies Hair & Beauty Salon in Mansehra`,
  description:
    "Care and Fair is a ladies hair and beauty salon on Old College Road, Mansehra — haircut, colour, keratin, facials, party and bridal makeup with easy WhatsApp booking.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable}`}>
        <Header />
        <main>{children}</main>
        <Footer />
        <a className="wa-float" href={generalWhatsapp} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
          <span aria-hidden>✆</span> WhatsApp
        </a>
      </body>
    </html>
  );
}
