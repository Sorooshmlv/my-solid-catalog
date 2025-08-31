import type { Product } from "../data/products";
import {
  NumberKeySorter,
  StringKeySorter,
  SortRegistry,
} from "../domain/sorting";

export type ProductSortId =
  | "price-asc"
  | "price-desc"
  | "name-asc"
  | "name-desc";

export const productSorts = new SortRegistry<Product>()
  .register(
    new NumberKeySorter<Product>(
      "price",
      "price-asc",
      "Price: Low → High",
      "asc"
    )
  )
  .register(
    new NumberKeySorter<Product>(
      "price",
      "price-desc",
      "Price: High → Low",
      "desc"
    )
  )
  .register(
    new StringKeySorter<Product>("name", "name-asc", "Name: A → Z", "asc")
  )
  .register(
    new StringKeySorter<Product>("name", "name-desc", "Name: Z → A", "desc")
  );

export const defaultProductSort: ProductSortId = "price-asc";
