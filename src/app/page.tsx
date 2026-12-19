import Link from "next/link";
import { CtaBand, ServiceCard } from "@/components/ui";
import { faqs, generalWhatsapp, salon, services, displayHours, displayPrice } from "@/data/salon";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div>
            <span className="eyebrow">Ladies Salon · Old College Road, Mansehra</span>
            <h1>Good hair days, <em>booked in one message.</em></h1>
            <p className="lead">
              Care and Fair brings hair, skin and bridal care together in one calm
              space — with services, prices and timings clear before you visit,
              and appointments confirmed on WhatsApp.
            </p>
            <div className="hero-actions">
              <Link href="/appointment/" className="btn btn-primary">Book Appointment</Link>
              <Link href="/services/" className="btn btn-ghost">Explore Services</Link>
            </div>
            <div className="hero-points">
              <div><strong>Clear prices</strong>No guessing, no surprises</div>
              <div><strong>WhatsApp booking</strong>Confirmed in minutes</div>
              <div><strong>Bridal dates</strong>Mehndi · Barat · Walima</div>
            </div>
          </div>
          <div className="hero-card">
            <div className="monogram">C&amp;F</div>
            <h2>Most-loved services</h2>
            <p>A few favourites — see the full menu with prices on the Services page.</p>
            <ul>
              {services.slice(0, 4).map((s) => (
                <li key={s.slug}><span>{s.name}</span><span>{displayPrice(s.price)}</span></li>
              ))}
            </ul>
            <a href={generalWhatsapp} target="_blank" rel="noreferrer" className="btn btn-copper">
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head center">
            <span className="eyebrow">Our Services</span>
            <h2>Everything your hair and skin need</h2>
            <p>From an everyday haircut to a full bridal look — pick a service to see what is included, how long it takes, and what it costs.</p>
          </div>
          <div className="grid grid-4">
            {services.map((s) => <ServiceCard key={s.slug} service={s} />)}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="wrap why">
          <div>
            <span className="eyebrow">Why Care and Fair</span>
            <h2 className="serif" style={{ fontSize: "clamp(1.9rem,4vw,2.7rem)", margin: "14px 0 12px" }}>
              No confusion. Just care, done fairly.
            </h2>
            <p style={{ color: "var(--muted)" }}>
              Most salon visits go wrong before they start — unclear prices, unknown
              timings, and booking that depends on someone picking up the phone.
              We fixed the boring parts so the visit itself can be relaxing.
            </p>
            <div style={{ marginTop: 26 }}>
              <Link href="/about/" className="btn btn-ghost">More About Us</Link>
            </div>
          </div>
          <div className="why-list">
            {[
              ["01", "Prices before you sit down", "Every service lists its price and duration, so you decide with full information."],
              ["02", "Appointments that start on time", "Book a slot on WhatsApp and it is kept for you — no waiting-room guessing."],
              ["03", "Honest hair advice", "Colour and keratin are assessed first. If your hair cannot handle it, we will tell you."],
              ["04", "Bridal dates reserved early", "Mehndi, Barat and Walima slots are booked by date, planned around your events."],
            ].map(([num, title, text]) => (
              <div className="why-item" key={num}>
                <span className="num">{num}</span>
                <div><h3>{title}</h3><p>{text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid grid-2" style={{ alignItems: "stretch" }}>
          <div className="panel">
            <span className="eyebrow" style={{ color: "#e8c39a" }}>Visit Us</span>
            <h2>Opening hours</h2>
            <p>{salon.address}. Walk-ins welcome when a chair is free; booked appointments come first.</p>
            <ul className="timings">
              {salon.timings.map((t) => (
                <li key={t.day}><span>{t.day}</span><span>{displayHours(t.hours)}</span></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="section-head" style={{ marginBottom: 24 }}>
              <span className="eyebrow">Good to Know</span>
              <h2>Questions, answered</h2>
            </div>
            <div className="faq-list">
              {faqs.slice(0, 3).map((f) => (
                <div className="faq-item" key={f.question}>
                  <h3>{f.question}</h3><p>{f.answer}</p>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 22 }}>
              <Link href="/faq/" className="btn btn-ghost">All FAQs</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap"><CtaBand /></div>
      </section>
    </>
  );
}
