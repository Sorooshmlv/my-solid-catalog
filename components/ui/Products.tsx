"use client";
import { defaultProductSort } from "@/lib/catalog/sorts";
import ProductGrid from "@/components/catalog/ProductGrid.client";
import { products, allCategories } from "@/lib/data/products";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function Products() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <section id="products" className="mt-12">
      <div className="flex items-end justify-between mb-4">
        <h2 className="text-xl font-semibold">Products</h2>
        <div
          className={`text-sm ${
            resolvedTheme === "dark" ? "text-white" : "text-gray-500"
          }`}
        >
          {products.length} items • {allCategories.length} categories
        </div>
      </div>
      <ProductGrid
        products={products}
        categories={allCategories}
        defaultSortId={defaultProductSort}
      />
    </section>
  );
}
