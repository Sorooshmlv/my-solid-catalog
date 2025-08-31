import type { Product } from "@/lib/data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="rounded-2xl shadow-sm ring-1 ring-black/5 p-4 bg-white flex flex-col">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-40 object-cover rounded-xl"
      />
      <div className="mt-3 flex-1">
        <h3 className="text-base font-semibold leading-tight dark:text-black">
          {product.name}
        </h3>
        <p className="text-sm text-gray-600 mt-1 line-clamp-2 dark:text-black">
          {product.description ??
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua"}
        </p>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span className="text-lg font-bold dark:text-black">
          ${product.price}
        </span>
        <span className="text-xs text-gray-500">{product.category}</span>
      </div>
    </div>
  );
}
