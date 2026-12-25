import { BUSINESS, CATEGORIES, EVENTS, FACTS, FAQ, HERO, HOW } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

// /llms.txt: a plain-text summary of the page for AI answer engines.
// Built only from the texts that already appear on the site (src/lib/content.ts),
// so it can never say something the page does not.
export function GET() {
  const lines = [
    `# ${BUSINESS.name}`,
    "",
    `> ${HERO.text}`,
    "",
    ...FACTS.map((f) => `- ${f.title}: ${f.text}`),
    `- טלפון: ${BUSINESS.phoneDisplay}`,
    `- וואטסאפ: https://wa.me/${BUSINESS.phoneIntl}`,
    `- אינסטגרם: ${BUSINESS.instagram}`,
    `- האתר: ${SITE_URL}/`,
    "",
    "## התפריט",
    "",
    ...CATEGORIES.flatMap((c) => [
      `### ${c.title}`,
      "",
      ...c.products.map((p) => `- ${p.name}: ${p.price} ₪${p.note ? ` (${p.note})` : ""}`),
      "",
    ]),
    `## ${EVENTS.title}`,
    "",
    EVENTS.text,
    "",
    ...EVENTS.points.map((p) => `- ${p.title}: ${p.text}`),
    ...EVENTS.trays.map((t) => `- ${t.title}: ${t.items}`),
    "",
    `## ${HOW.title}`,
    "",
    ...HOW.steps.map((s) => `- ${s.title}: ${s.text}${s.extra ? ` ${s.extra}` : ""}`),
    "",
    "## שאלות נפוצות",
    "",
    ...FAQ.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
