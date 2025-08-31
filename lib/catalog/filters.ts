import { Specification } from "../domain/specification";
import type { Product } from "../data/products";

export class CategorySpec implements Specification<Product> {
  private readonly cats: Set<string>;
  constructor(categories: Iterable<string>) {
    this.cats = new Set(categories);
  }
  isSatisfiedBy(p: Product): boolean {
    return this.cats.size === 0 || this.cats.has(p.category);
  }
}
