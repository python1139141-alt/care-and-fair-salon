import Link from "next/link";
import { salon, services, displayHours } from "@/data/salon";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <h3>{salon.name}</h3>
            <p>{salon.tagline}. Clear services, clear prices, and appointments that start on time.</p>
            <p style={{ marginTop: 14 }}>{salon.address}</p>
            <a href={`tel:${salon.phoneIntl}`} style={{ fontWeight: 700 }}>{salon.phoneDisplay}</a>
          </div>
          <div>
            <h3>Explore</h3>
            <Link href="/">Home</Link>
            <Link href="/services/">Services</Link>
            <Link href="/about/">About</Link>
            <Link href="/appointment/">Book Appointment</Link>
            <Link href="/faq/">FAQ</Link>
            <Link href="/contact/">Contact</Link>
          </div>
          <div>
            <h3>Services</h3>
            {services.slice(0, 6).map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}/`}>{s.name}</Link>
            ))}
          </div>
          <div>
            <h3>Opening Hours</h3>
            <ul className="timings">
              {salon.timings.map((t) => (
                <li key={t.day}><span>{t.day}</span><span>{displayHours(t.hours)}</span></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {salon.name}, Mansehra. All rights reserved.</span>
          <span>Ladies salon · Old College Road</span>
        </div>
      </div>
    </footer>
  );
}
