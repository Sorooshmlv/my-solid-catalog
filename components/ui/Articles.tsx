"use client";
import { articles } from "@/lib/data/articles";
import ArticleCard from "@/components/ui/ArticleCard";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function Articles() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <section id="articles" className="mt-16">
      <div className="flex items-end justify-between mb-4">
        <h2 className="text-xl font-semibold">Latest Articles</h2>
        <a
          href="#"
          className={`text-sm text-gray-600 ${
            resolvedTheme === "dark"
              ? "text-white hover:text-white"
              : "text-gray-500 hover:text-black"
          }`}
        >
          View all
        </a>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {articles.map((a) => (
          <ArticleCard key={a.id} article={a} />
        ))}
      </div>
    </section>
  );
}
