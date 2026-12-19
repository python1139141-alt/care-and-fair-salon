"use client";
import Link from "next/link";
import { useState } from "react";
import { salon } from "@/data/salon";

const links = [
  { href: "/", label: "Home" },
  { href: "/services/", label: "Services" },
  { href: "/about/", label: "About" },
  { href: "/faq/", label: "FAQ" },
  { href: "/contact/", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <span>{salon.address}</span>
          <span>
            Call / WhatsApp: <a href={`tel:${salon.phoneIntl}`}>{salon.phoneDisplay}</a>
          </span>
        </div>
      </div>
      <header className="header">
        <div className="wrap">
          <Link href="/" className="logo" aria-label="Care and Fair home">
            <span className="logo-mark">C</span>
            <span>
              <span className="logo-name">{salon.name}</span>
              <span className="logo-sub" style={{ display: "block" }}>Hair · Skin · Bridal</span>
            </span>
          </Link>
          <nav className="nav" aria-label="Main">
            {links.map((l) => (
              <Link key={l.href} href={l.href}>{l.label}</Link>
            ))}
            <Link href="/appointment/" className="btn btn-copper">Book Appointment</Link>
          </nav>
          <button className="menu-btn" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
            {open ? "✕" : "☰"}
          </button>
        </div>
        <div className={`mobile-nav wrap ${open ? "open" : ""}`}>
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</Link>
          ))}
          <Link href="/appointment/" className="btn btn-copper" onClick={() => setOpen(false)}>
            Book Appointment
          </Link>
        </div>
      </header>
    </>
  );
}
