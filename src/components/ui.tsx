import Link from "next/link";
import { generalWhatsapp, type Service, displayPrice, displayDuration } from "@/data/salon";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="card">
      <div className="card-icon" aria-hidden>{service.icon}</div>
      <h3>{service.name}</h3>
      <p>{service.short}</p>
      <div className="card-meta">
        <span>{displayDuration(service.duration)}</span>
        <span className="price">{displayPrice(service.price)}</span>
      </div>
      <Link className="card-link" href={`/services/${service.slug}/`}>
        View details →
      </Link>
    </article>
  );
}

export function CtaBand() {
  return (
    <div className="cta">
      <h2>Your chair is waiting.</h2>
      <p>
        Message us on WhatsApp with the service you want and your preferred time —
        we will confirm your appointment right away.
      </p>
      <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
        <Link href="/appointment/" className="btn btn-light">Book Appointment</Link>
        <a href={generalWhatsapp} target="_blank" rel="noreferrer" className="btn btn-ghost" style={{ borderColor: "#fff", color: "#fff" }}>
          WhatsApp Us
        </a>
      </div>
    </div>
  );
}
