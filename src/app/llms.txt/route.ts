import {
  ADDRESS,
  CONTACT,
  INSTAGRAM_URL,
  NAV,
  ONLINE_PLAN,
  PARTNER_CARDS,
  PHONE_URL,
  PLANS,
  QUALIFICATIONS,
  SINGLE_SESSION,
  SITE,
  WHATSAPP_URL,
} from "../data";

// /llms.txt – opis strony dla asystentów AI (format: llmstxt.org).
// Lighthouse („Przeglądanie agentowe”) wymaga nagłówka H1 i linków
// w formacie Markdown [tekst](adres) – same adresy nie wystarczą.

const plan = (p: { name: string; price: string; features: string[] }) =>
  `- **${p.name}** – ${p.price}: ${p.features.join(", ")}`;

const MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${ADDRESS.place}, ${ADDRESS.street}, ${ADDRESS.city}`,
)}`;

export function GET() {
  const body = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.description}`,
    "",
    "## Strona",
    "",
    `- [Strona główna](${SITE.url})`,
    ...NAV.filter((item) => item.href !== "#start").map(
      (item) => `- [${item.label}](${SITE.url}/${item.href})`,
    ),
    "",
    "## Kontakt",
    "",
    `- Telefon: [${CONTACT.phone}](${PHONE_URL})`,
    `- WhatsApp: [${CONTACT.phone}](${WHATSAPP_URL})`,
    `- E-mail: [${CONTACT.email}](mailto:${CONTACT.email})`,
    `- Instagram: [@${CONTACT.instagram}](${INSTAGRAM_URL})`,
    `- Formularz kontaktowy: [${SITE.url}/#kontakt](${SITE.url}/#kontakt)`,
    "",
    "## Miejsce treningów",
    "",
    `- [${ADDRESS.place}, ${ADDRESS.street}, ${ADDRESS.city}](${MAP_URL}) – Ursynów, przy stacji metra Ursynów, blisko Natolina i Kabat`,
    `- Karty honorowane w klubie: ${PARTNER_CARDS.map((c) => c.name).join(", ")}`,
    "",
    ...(QUALIFICATIONS.length > 0
      ? ["## Kwalifikacje", "", ...QUALIFICATIONS.map((q) => `- ${q}`), ""]
      : []),
    "## Cennik",
    "",
    plan(SINGLE_SESSION),
    ...PLANS.map(plan),
    plan(ONLINE_PLAN),
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
