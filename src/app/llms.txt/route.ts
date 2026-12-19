import {
  ADDRESS,
  CONTACT,
  FAQ,
  INSTAGRAM_URL,
  ONLINE_PLAN,
  PARTNER_CARDS,
  PLANS,
  QUALIFICATIONS,
  SINGLE_SESSION,
  SITE,
} from "../data";

const plan = (p: { name: string; price: string; features: string[] }) =>
  `- **${p.name}** – ${p.price}: ${p.features.join(", ")}`;

export function GET() {
  const body = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.description}`,
    "",
    "## Kontakt",
    "",
    `- Strona: ${SITE.url}/`,
    `- Telefon: ${CONTACT.phone}`,
    `- E-mail: ${CONTACT.email}`,
    `- Instagram: ${INSTAGRAM_URL}`,
    `- Miejsce treningów: ${ADDRESS.place}, ${ADDRESS.street}, ${ADDRESS.city} (Ursynów, przy stacji metra Ursynów, blisko Natolina i Kabat)`,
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
    "## Najczęstsze pytania",
    "",
    ...FAQ.flatMap((item) => [`### ${item.question}`, "", item.answer, ""]),
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
