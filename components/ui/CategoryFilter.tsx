"use client";

export default function CategoryFilter({
  categories,
  selected,
  onChange,
}: {
  categories: string[];
  selected: Set<string>;
  onChange: (next: Set<string>) => void;
}) {
  const toggle = (cat: string) => {
    const next = new Set(selected);
    next.has(cat) ? next.delete(cat) : next.add(cat);
    onChange(next);
  };

  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => toggle(cat)}
          className={
            "px-3 py-1 rounded-full text-sm ring-1 cursor-pointer hover:bg-gray-300 " +
            (selected.has(cat)
              ? " bg-black text-white ring-black"
              : " bg-white  text-gray-700 ring-gray-300")
          }
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
