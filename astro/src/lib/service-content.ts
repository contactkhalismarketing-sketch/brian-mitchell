// Shape of the long-form service page copy (Dec 2026 content upload). Strings may contain inline HTML (links, <strong>).
export type ServiceBlock =
  | { type: "p"; html: string }
  | { type: "more"; html: string }
  | { type: "list"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "leads"; columns: 2 | 3; items: [string, string][] }
  | { type: "steps"; items: [string, string][] }
  | { type: "cards"; columns: 2 | 3; items: { title: string; body: string[] }[] }
  | { type: "table"; columns: string[]; rows: string[][] };

export interface ServiceContent {
  meta: { title: string; description: string };
  hero: { title: string; subtitle: string };
  intro: string[];
  cta: { label: string; href: string };
  trust?: string[];
  sections: { id: string; title: string; blocks: ServiceBlock[] }[];
  faqHeading: string;
  faqs: [string, string][];
  closing: { title: string; text: string };
}
