import type { Metadata } from "next";
import { CtaBand, ServiceCard } from "@/components/ui";
import { services } from "@/data/salon";

export const metadata: Metadata = {
  title: "Services & Prices | Care and Fair Mansehra",
  description: "Haircut, colour, keratin, facials, manicure, waxing, party and bridal makeup at Care and Fair, Old College Road Mansehra — with prices and durations.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero wrap">
        <span className="eyebrow">Services &amp; Prices</span>
        <h1>Choose your service</h1>
        <p>Every service with its duration and price, clear upfront. Tap a service to see exactly what is included.</p>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="grid grid-4">
            {services.map((s) => <ServiceCard key={s.slug} service={s} />)}
          </div>
          <p style={{ color: "var(--muted)", marginTop: 28, fontSize: "0.92rem" }}>
            Colour, keratin and bridal prices can depend on hair length and condition —
            message us on WhatsApp for an exact quote before your visit.
          </p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap"><CtaBand /></div>
      </section>
    </>
  );
}
