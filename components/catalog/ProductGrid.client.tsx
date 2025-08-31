"use client";
import { useMemo, useState, useCallback } from "react";
import type { Product } from "@/lib/data/products";
import ProductCard from "@/components/ui/ProductCard";
import CategoryFilter from "@/components/ui/CategoryFilter";
import SortSelect from "@/components/ui/SortSelect";
import { AllSpec, AndSpec, filterBy } from "@/lib/domain/specification";
import { applySort } from "@/lib/domain/sorting";
import { CategorySpec } from "@/lib/catalog/filters";
import { productSorts } from "@/lib/catalog/sorts";

export default function ProductGrid({
  products,
  categories,
  defaultSortId,
}: {
  products: readonly Product[];
  categories: string[];
  defaultSortId: string;
}) {
  // UI state only — logic stays in domain layer
  const [selectedCats, setSelectedCats] = useState<Set<string>>(new Set());
  const [sortId, setSortId] = useState<string>(defaultSortId);

  const spec = useMemo(() => {
    if (selectedCats.size === 0) return new AllSpec<Product>();
    return new AndSpec<Product>([new CategorySpec(selectedCats)]);
  }, [selectedCats]);

  const sorter = useMemo(() => productSorts.get(sortId), [sortId]);

  const filteredSorted = useMemo(() => {
    const filtered = filterBy(products, spec);
    return applySort(filtered, sorter);
  }, [products, spec, sorter]);

  const onCatsChange = useCallback(
    (next: Set<string>) => setSelectedCats(next),
    []
  );

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 ">
        <CategoryFilter
          categories={categories}
          selected={selectedCats}
          onChange={onCatsChange}
        />
        <SortSelect
          options={productSorts.entries()}
          value={sortId}
          onChange={setSortId}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredSorted.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
