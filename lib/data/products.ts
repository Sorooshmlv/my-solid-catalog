export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string; // public path (e.g., /images/p1.jpg)
  description?: string;
  tags?: string[];
  rating?: number; // 0..5
};

export const products: Product[] = [
  {
    id: "p1",
    name: "AI Copywriter Pro",
    price: 29,
    category: "Software",
    image: "https://picsum.photos/id/2/5000/3333",
    tags: ["AI", "Writing"],
    rating: 4.7,
  },
  {
    id: "p2",
    name: "UX Audit Toolkit",
    price: 49,
    category: "Design",
    image: "https://picsum.photos/id/20/3670/2462",
    tags: ["UX", "Audit"],
    rating: 4.5,
  },
  {
    id: "p3",
    name: "Marketing Planner",
    price: 19,
    category: "Marketing",
    image: "https://picsum.photos/id/26/4209/2769",
    tags: ["CRM", "Plan"],
    rating: 4.2,
  },
  {
    id: "p4",
    name: "A/B Test Runner",
    price: 39,
    category: "Software",
    image: "https://picsum.photos/id/36/4179/2790",
    tags: ["Experiment"],
    rating: 4.6,
  },
  {
    id: "p5",
    name: "Icon Pack 2,000+",
    price: 24,
    category: "Design",
    image: "https://picsum.photos/id/60/1920/1200",
    tags: ["Icons"],
    rating: 4.4,
  },
  {
    id: "p6",
    name: "SEO Assistant",
    price: 35,
    category: "Marketing",
    image: "https://picsum.photos/id/96/4752/3168",
    tags: ["SEO"],
    rating: 4.1,
  },
  {
    id: "p7",
    name: "Prompt Library",
    price: 12,
    category: "Software",
    image: "https://picsum.photos/id/119/3264/2176",
    tags: ["AI", "Prompts"],
    rating: 4.0,
  },
  {
    id: "p8",
    name: "Landing Page Kit",
    price: 59,
    category: "Design",
    image: "https://picsum.photos/id/160/3200/2119",
    tags: ["Templates"],
    rating: 4.8,
  },
  {
    id: "p9",
    name: "Email Warmup",
    price: 27,
    category: "Marketing",
    image: "https://picsum.photos/id/180/2400/1600",
    tags: ["Email"],
    rating: 4.3,
  },
];

export const allCategories = Array.from(
  new Set(products.map((p) => p.category))
).sort();
