import type { Metadata } from "next";
import { CtaBand } from "@/components/ui";
import { salon } from "@/data/salon";

export const metadata: Metadata = {
  title: "About | Care and Fair Mansehra",
  description: "About Care and Fair, a ladies hair and beauty salon on Old College Road, Mansehra.",
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero wrap">
        <span className="eyebrow">About Us</span>
        <h1>{salon.about.heading}</h1>
        <p>{salon.tagline}.</p>
      </section>
      <section className="section" style={{ paddingTop: 36 }}>
        <div className="wrap why">
          <div>
            {salon.about.paragraphs.filter((p) => !p.includes("[PLACEHOLDER")).map((p) => (
              <p key={p.slice(0, 24)} style={{ color: "var(--muted)", marginBottom: 18, fontSize: "1.05rem" }}>{p}</p>
            ))}
            <div className="info-card" style={{ marginTop: 28 }}>
              <h3>Meet the owner</h3>
              <p>{salon.owner.includes("[PLACEHOLDER") ? "The owner personally looks after appointments and bridal bookings — message on WhatsApp and you will speak to the salon directly." : salon.owner}</p>
            </div>
          </div>
          <div className="why-list">
            {[
              ["01", "Clear before you commit", "Services, prices and timings are published, so there are no surprises at the counter."],
              ["02", "Care first, always", "Hair is assessed before chemical services. Healthy hair matters more than a quick result."],
              ["03", "Fair, honest pricing", "The name is the promise — fair prices, explained upfront, with no pressure to add extras."],
              ["04", "Booked means reserved", "Your WhatsApp booking holds your slot, including bridal dates in busy season."],
            ].map(([num, title, text]) => (
              <div className="why-item" key={num}>
                <span className="num">{num}</span>
                <div><h3>{title}</h3><p>{text}</p></div>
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
