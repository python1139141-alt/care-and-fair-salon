import type { Metadata } from "next";
import BookingForm from "@/components/BookingForm";
import { salon, displayHours } from "@/data/salon";

export const metadata: Metadata = {
  title: "Book Appointment | Care and Fair Mansehra",
  description: "Book a hair, skin or bridal appointment at Care and Fair Mansehra — the form opens WhatsApp with your details ready.",
};

export default function AppointmentPage() {
  return (
    <>
      <section className="page-hero wrap">
        <span className="eyebrow">Appointments</span>
        <h1>Book your appointment</h1>
        <p>Fill in the form and WhatsApp will open with your booking ready to send. We confirm your slot on the same chat.</p>
      </section>
      <section className="section" style={{ paddingTop: 36 }}>
        <div className="wrap grid grid-2" style={{ alignItems: "start" }}>
          <BookingForm />
          <div>
            <div className="panel">
              <h2>Opening hours</h2>
              <p>Booked appointments are taken first. For bridal and keratin, please book ahead.</p>
              <ul className="timings">
                {salon.timings.map((t) => (
                  <li key={t.day}><span>{t.day}</span><span>{displayHours(t.hours)}</span></li>
                ))}
              </ul>
            </div>
            <div className="info-card" style={{ marginTop: 22 }}>
              <h3>Prefer to talk first?</h3>
              <p>Call or WhatsApp us on <strong>{salon.phoneDisplay}</strong> and tell us what you need — we will suggest the right service and time.</p>
              <p style={{ marginTop: 10 }}>{salon.address}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
