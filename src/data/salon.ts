// ============================================================
// Care and Fair — ALL salon content lives in this one file.
// Edit names, services, prices, timings and FAQs here only.
// Anything marked [PLACEHOLDER] must be confirmed with the
// salon owner before the site is treated as final.
// ============================================================

export const salon = {
  name: "Care and Fair",
  tagline: "Hair, skin and bridal care in the heart of Mansehra",
  city: "Mansehra",
  address: "Old College Road, Mansehra, Pakistan",
  // Opens a Google Maps search for the salon. Replace with the exact
  // pinned location link once the owner confirms it.
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Care+and+Fair+Salon+Old+College+Road+Mansehra",
  phoneDisplay: "0345 3080579",
  phoneIntl: "+923453080579",
  whatsapp: "923453080579",
  owner: "[PLACEHOLDER: Owner name]",
  // [PLACEHOLDER] Confirm opening hours with the owner.
  timings: [
    { day: "Monday", hours: "[PLACEHOLDER: e.g. 10:00 AM – 7:00 PM]" },
    { day: "Tuesday", hours: "[PLACEHOLDER]" },
    { day: "Wednesday", hours: "[PLACEHOLDER]" },
    { day: "Thursday", hours: "[PLACEHOLDER]" },
    { day: "Friday", hours: "[PLACEHOLDER]" },
    { day: "Saturday", hours: "[PLACEHOLDER]" },
    { day: "Sunday", hours: "[PLACEHOLDER]" },
  ],
  about: {
    heading: "A calm chair, honest advice, and hair that behaves",
    paragraphs: [
      "Care and Fair is a ladies' hair and beauty salon on Old College Road, Mansehra. The idea is simple: clear services, clear prices, and an appointment that starts on time — so you never have to guess what something costs or wait around wondering when your turn will come.",
      "[PLACEHOLDER: Add the salon's own story here — when it opened, what it is known for, and a line from the owner.]",
    ],
  },
};

export type Service = {
  slug: string;
  name: string;
  short: string;
  description: string;
  includes: string[];
  duration: string; // [PLACEHOLDER] confirm typical duration
  price: string; // [PLACEHOLDER] confirm price
  icon: string; // small unicode mark used in the UI
};

export const services: Service[] = [
  {
    slug: "haircut-and-styling",
    name: "Haircut & Styling",
    short: "Cuts shaped to your hair type, finished with a blow-dry.",
    description:
      "A consultation first, then a cut that suits your face shape, hair texture and how much time you actually spend styling at home. Every haircut is finished with a wash and blow-dry so you leave seeing exactly how it will look.",
    includes: ["Consultation", "Wash", "Cut", "Blow-dry finish"],
    duration: "[PLACEHOLDER: e.g. 45–60 minutes]",
    price: "[PLACEHOLDER: Rs. ____]",
    icon: "✂",
  },
  {
    slug: "hair-colour",
    name: "Hair Colour",
    short: "Full colour, roots, highlights and balayage tones.",
    description:
      "From covering greys to soft highlights and balayage, colour is planned around your skin tone and the condition of your hair. A strand check is done first for lightening services so your hair stays healthy.",
    includes: ["Colour consultation", "Strand check for lightening", "Colour application", "Toner & finish"],
    duration: "[PLACEHOLDER: e.g. 2–3 hours]",
    price: "[PLACEHOLDER: Rs. ____]",
    icon: "◐",
  },
  {
    slug: "keratin-and-rebonding",
    name: "Keratin & Rebonding",
    short: "Smooth, frizz-free hair that is easy to manage daily.",
    description:
      "Keratin smoothing for frizz control and shine, or rebonding for a straighter finish. We will look at your hair history first — previous colour or treatments matter — and tell you honestly which option your hair can handle.",
    includes: ["Hair assessment", "Treatment application", "Heat sealing", "Aftercare guidance"],
    duration: "[PLACEHOLDER: e.g. 3–4 hours]",
    price: "[PLACEHOLDER: Rs. ____]",
    icon: "≋",
  },
  {
    slug: "facial-and-skin-care",
    name: "Facial & Skin Care",
    short: "Cleansing, glow and hydration facials for every skin type.",
    description:
      "Facials matched to your skin — deep cleansing for congested skin, hydration for dryness, and glow treatments before an event. Tell us about sensitivity or acne first so products are chosen safely.",
    includes: ["Skin assessment", "Cleanse & exfoliation", "Mask & massage", "Moisturise & SPF advice"],
    duration: "[PLACEHOLDER: e.g. 60 minutes]",
    price: "[PLACEHOLDER: Rs. ____]",
    icon: "✿",
  },
  {
    slug: "manicure-and-pedicure",
    name: "Manicure & Pedicure",
    short: "Neat hands and feet, with polish of your choice.",
    description:
      "Soak, shape, cuticle care and massage for hands and feet, finished with polish. A good reset before events, or simply because your feet deserve it.",
    includes: ["Soak & scrub", "Nail shaping", "Cuticle care", "Massage & polish"],
    duration: "[PLACEHOLDER: e.g. 60–75 minutes]",
    price: "[PLACEHOLDER: Rs. ____]",
    icon: "❀",
  },
  {
    slug: "waxing-and-threading",
    name: "Waxing & Threading",
    short: "Brows, upper lip, arms, legs and full-body waxing.",
    description:
      "Threading for brows and face, and waxing for arms, legs and full body, done with clean, single-use applicators. Sensitive skin? Mention it when booking and we will plan accordingly.",
    includes: ["Brow shaping", "Face threading", "Arm & leg wax", "Full-body wax"],
    duration: "[PLACEHOLDER: e.g. 15–60 minutes]",
    price: "[PLACEHOLDER: Rs. ____]",
    icon: "✦",
  },
  {
    slug: "party-makeup",
    name: "Party Makeup",
    short: "Soft glam or full glam, with hairstyling to match.",
    description:
      "Makeup for dinners, dholki, engagements and family events — base that lasts, eyes that photograph well, and hairstyling to complete the look. Bring a reference photo if you have a look in mind.",
    includes: ["Skin prep", "Makeup application", "Lashes", "Hairstyling"],
    duration: "[PLACEHOLDER: e.g. 60–90 minutes]",
    price: "[PLACEHOLDER: Rs. ____]",
    icon: "♡",
  },
  {
    slug: "bridal-makeup",
    name: "Bridal Makeup",
    short: "Mehndi, Barat and Walima looks, booked by date.",
    description:
      "Bridal makeup planned around your outfit, jewellery and event timings, with hairstyling and dupatta setting. Bridal dates fill quickly in wedding season, so book your date early and we will keep your slot reserved.",
    includes: ["Bridal consultation", "Makeup & lashes", "Hairstyling", "Dupatta setting"],
    duration: "[PLACEHOLDER: e.g. 2–3 hours]",
    price: "[PLACEHOLDER: Rs. ____]",
    icon: "♛",
  },
];

export const faqs = [
  {
    question: "How do I book an appointment?",
    answer:
      "Tap any Book Appointment button or fill in the appointment form — WhatsApp will open with your message ready to send. You can also call or WhatsApp us directly on 0345 3080579. We will confirm your time.",
  },
  {
    question: "Where is the salon located?",
    answer:
      "Care and Fair is on Old College Road, Mansehra. Use the directions button on our Contact page to open the location in Google Maps.",
  },
  {
    question: "What are the opening hours?",
    answer:
      "Opening hours are listed on our Contact page — please confirm on WhatsApp before visiting, as timings can change on event days.",
  },
  {
    question: "How much do services cost?",
    answer:
      "Message us on WhatsApp for the current price of any service. For colour, keratin and bridal work the final price depends on hair length and condition, so we will confirm an exact quote before your appointment.",
  },
  {
    question: "Do I need an appointment, or can I walk in?",
    answer:
      "Walk-ins are welcome when a chair is free, but booked appointments are taken first. For bridal, colour and keratin, please book ahead so enough time is kept for you.",
  },
  {
    question: "How early should I book bridal makeup?",
    answer:
      "As early as your date is fixed — wedding-season dates go first. Send your event date on WhatsApp and we will confirm availability for Mehndi, Barat and Walima.",
  },
  {
    question: "What should I do before a keratin or colour appointment?",
    answer:
      "Tell us about previous colour, rebonding or henna when booking, and arrive with clean, dry hair if possible. We will assess your hair first and only proceed if it is safe.",
  },
  {
    question: "Can I change or cancel my appointment?",
    answer:
      "Yes — just message us on WhatsApp as early as you can and we will move your slot. For bridal dates, please inform us well in advance.",
  },
];

export function whatsappLink(message: string) {
  return `https://wa.me/${salon.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const generalWhatsapp = whatsappLink(
  "Assalam-o-Alaikum, I would like to ask about an appointment at Care and Fair."
);

// Display helpers: unconfirmed [PLACEHOLDER] values are shown discreetly
// to visitors instead of leaking raw placeholder text.
export function displayPrice(price: string): string {
  return price.includes("[PLACEHOLDER") ? "Ask us" : price;
}
export function displayDuration(duration: string): string {
  return duration.includes("[PLACEHOLDER") ? "By appointment" : duration;
}
export function displayHours(hours: string): string {
  return hours.includes("[PLACEHOLDER") ? "Call to confirm" : hours;
}
