import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ServiceCard } from "@/components/ui";
import { salon, services, whatsappLink, displayPrice, displayDuration } from "@/data/salon";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: `${service.name} | ${salon.name} Mansehra`,
    description: `${service.short} Book ${service.name.toLowerCase()} at Care and Fair, Old College Road Mansehra on WhatsApp.`,
  };
}

export default async function ServiceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();
  const others = services.filter((s) => s.slug !== slug).slice(0, 3);
  const bookLink = whatsappLink(
    `Assalam-o-Alaikum, I would like to book ${service.name} at Care and Fair. Please confirm availability.`
  );

  return (
    <>
      <section className="page-hero wrap">
        <p className="breadcrumb"><Link href="/services/">Services</Link> / {service.name}</p>
        <h1>{service.name}</h1>
        <p>{service.short}</p>
      </section>
      <section className="section" style={{ paddingTop: 36 }}>
        <div className="wrap detail">
          <div>
            <h2 style={{ marginTop: 0 }}>About this service</h2>
            <p>{service.description}</p>
            <h2>What is included</h2>
            <ul className="includes">
              {service.includes.map((i) => <li key={i}>{i}</li>)}
            </ul>
            <h2>Before you come</h2>
            <p>
              Book ahead on WhatsApp so your time is reserved. If you have previous
              colour, rebonding, henna or sensitive skin, mention it when booking —
              it helps us plan your service safely.
            </p>
          </div>
          <aside className="booking-box">
            <h3>Book {service.name}</h3>
            <div className="row"><span>Duration</span><span>{displayDuration(service.duration)}</span></div>
            <div className="row"><span>Price</span><span>{displayPrice(service.price)}</span></div>
            <div className="row"><span>Location</span><span>Old College Road, Mansehra</span></div>
            <a href={bookLink} target="_blank" rel="noreferrer" className="btn btn-copper">
              Book on WhatsApp
            </a>
            <Link href="/appointment/" className="btn btn-ghost">Use Booking Form</Link>
            <p className="form-note">Prefer to call? {salon.phoneDisplay}</p>
          </aside>
        </div>
      </section>
      <section className="section section-alt">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Keep Exploring</span>
            <h2>You may also like</h2>
          </div>
          <div className="grid grid-3">
            {others.map((s) => <ServiceCard key={s.slug} service={s} />)}
          </div>
        </div>
      </section>
    </>
  );
}
