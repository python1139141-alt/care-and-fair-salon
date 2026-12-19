"use client";
import { useState } from "react";
import { salon, services, whatsappLink } from "@/data/salon";

export default function BookingForm({ defaultService = "" }: { defaultService?: string }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(defaultService);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [note, setNote] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const lines = [
      "Assalam-o-Alaikum, I would like to book an appointment at Care and Fair.",
      name && `Name: ${name}`,
      phone && `Phone: ${phone}`,
      service && `Service: ${service}`,
      date && `Preferred date: ${date}`,
      time && `Preferred time: ${time}`,
      note && `Note: ${note}`,
    ].filter(Boolean);
    window.open(whatsappLink(lines.join("\n")), "_blank");
  }

  return (
    <form className="form-card" onSubmit={submit}>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="name">Your name</label>
          <input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Ayesha Khan" required />
        </div>
        <div className="field">
          <label htmlFor="phone">Phone / WhatsApp number</label>
          <input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="03XX XXXXXXX" required />
        </div>
        <div className="field">
          <label htmlFor="service">Service</label>
          <select id="service" value={service} onChange={(e) => setService(e.target.value)} required>
            <option value="">Select a service</option>
            {services.map((s) => (
              <option key={s.slug} value={s.name}>{s.name}</option>
            ))}
            <option value="Other / not sure">Other / not sure</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="date">Preferred date</label>
          <input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="time">Preferred time</label>
          <input id="time" value={time} onChange={(e) => setTime(e.target.value)} placeholder="e.g. 2:00 PM" />
        </div>
        <div className="field">
          <label htmlFor="note">Anything we should know?</label>
          <input id="note" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Hair history, event date, sensitivity…" />
        </div>
      </div>
      <button type="submit" className="btn btn-copper" style={{ marginTop: 24, width: "100%" }}>
        Send Booking on WhatsApp
      </button>
      <p className="form-note">
        Tapping the button opens WhatsApp to {salon.phoneDisplay} with your details filled in.
        Just press send — we will confirm your slot.
      </p>
    </form>
  );
}
