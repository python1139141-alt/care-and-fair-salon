import type { Metadata } from "next";
import { CtaBand } from "@/components/ui";
import { faqs } from "@/data/salon";

export const metadata: Metadata = {
  title: "FAQ | Care and Fair Mansehra",
  description: "Booking, prices, timings and bridal questions answered for Care and Fair salon, Mansehra.",
};

export default function FaqPage() {
  return (
    <>
      <section className="page-hero wrap">
        <span className="eyebrow">FAQ</span>
        <h1>Questions, answered</h1>
        <p>Anything else on your mind? Message us on WhatsApp — we reply on the same number.</p>
      </section>
      <section className="section" style={{ paddingTop: 36 }}>
        <div className="wrap">
          <div className="faq-list">
            {faqs.map((f) => (
              <div className="faq-item" key={f.question}>
                <h3>{f.question}</h3>
                <p>{f.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap"><CtaBand /></div>
      </section>
    </>
  );
}
