export type Article = {
  id: string;
  title: string;
  excerpt: string;
  date: string; // ISO
  cover: string; // public path
  url?: string; // external or internal
  tags?: string[];
};

export const articles: Article[] = [
  {
    id: "a1",
    title: "Design Systems that Scale",
    excerpt:
      "A practical guide to keep your components consistent as teams grow.",
    date: "2025-08-12",
    cover: "https://picsum.photos/id/96/4752/3168",
    tags: ["Design"],
  },
  {
    id: "a2",
    title: "Ship Faster with App Router",
    excerpt:
      "SSR/ISR, streaming and data fetching patterns for modern Next.js.",
    date: "2025-07-30",
    cover: "https://picsum.photos/id/160/3200/2119",
    tags: ["Next.js"],
  },
  {
    id: "a3",
    title: "SEO in the Age of AI",
    excerpt: "What actually matters for ranking when models summarize the web.",
    date: "2025-06-02",
    cover: "https://picsum.photos/id/180/2400/1600",
    tags: ["SEO", "AI"],
  },
];
