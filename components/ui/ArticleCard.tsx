import type { Article } from "@/lib/data/articles";

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="rounded-2xl shadow-sm ring-1 ring-black/5 overflow-hidden bg-white">
      <img
        src={article.cover}
        alt={article.title}
        className="w-full h-40 object-cover"
      />
      <div className="p-4">
        <h3 className="text-base font-semibold dark:text-gray-950">
          {article.title}
        </h3>
        <p className="text-sm text-gray-600 mt-1 line-clamp-2">
          {article.excerpt}
        </p>
        <div className="mt-2 text-xs text-gray-500">
          {new Date(article.date).toLocaleDateString()}
        </div>
      </div>
    </article>
  );
}
