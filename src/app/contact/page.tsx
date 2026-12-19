import type { Metadata } from "next";
import Link from "next/link";
import { generalWhatsapp, salon, displayHours } from "@/data/salon";

export const metadata: Metadata = {
  title: "Contact | Care and Fair Mansehra",
  description: "Visit Care and Fair on Old College Road, Mansehra. Call or WhatsApp 0345 3080579 for appointments.",
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero wrap">
        <span className="eyebrow">Contact</span>
        <h1>Visit or message us</h1>
        <p>We are on Old College Road, Mansehra. Message on WhatsApp for the fastest reply.</p>
      </section>
      <section className="section" style={{ paddingTop: 36 }}>
        <div className="wrap grid grid-3">
          <div className="info-card">
            <h3>📍 Address</h3>
            <p>{salon.address}</p>
            <a href={salon.mapsUrl} target="_blank" rel="noreferrer" className="btn btn-ghost" style={{ marginTop: 18 }}>
              Get Directions
            </a>
          </div>
          <div className="info-card">
            <h3>✆ Call / WhatsApp</h3>
            <p style={{ fontSize: "1.25rem", fontWeight: 800, color: "var(--sage-deep)" }}>{salon.phoneDisplay}</p>
            <p style={{ marginTop: 6 }}>Appointments, prices and bridal dates — all on one number.</p>
            <a href={generalWhatsapp} target="_blank" rel="noreferrer" className="btn btn-copper" style={{ marginTop: 18 }}>
              Chat on WhatsApp
            </a>
          </div>
          <div className="info-card">
            <h3>◷ Opening Hours</h3>
            <ul className="timings timings-light" style={{ marginTop: 6 }}>
              {salon.timings.map((t) => (
                <li key={t.day}><span>{t.day}</span><span>{displayHours(t.hours)}</span></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="wrap" style={{ marginTop: 44, textAlign: "center" }}>
          <Link href="/appointment/" className="btn btn-primary">Book an Appointment</Link>
        </div>
      </section>
    </>
  );
}
