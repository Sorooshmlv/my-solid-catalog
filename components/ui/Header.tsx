"use client";
import { BookImage, User, CreditCard } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { useTheme } from "next-themes";

export default function Header() {
  const { resolvedTheme } = useTheme();

  return (
    <header
      className={`max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap justify-between items-center rounded-3xl gap-2 sm:gap-4 ${
        resolvedTheme === "dark" ? "bg-gray-900" : "bg-white"
      }`}
    >
      {/* Logo */}
      <div className="inline-flex items-center gap-2 sm:gap-3 flex-shrink-0">
        <BookImage size={32} />
        <span
          className={`font-bold text-base sm:text-lg ${
            resolvedTheme === "dark" ? "text-white" : "text-black"
          }`}
        >
          My Catalog
        </span>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-4 mt-2 sm:mt-0">
        {/* Theme toggle */}
        <ThemeToggle />

        {/* Login */}
        <button
          className={`flex items-center gap-1 px-3 py-1 rounded-lg transition-colors cursor-pointer text-sm sm:text-base ${
            resolvedTheme === "dark"
              ? "text-white hover:bg-gray-700"
              : "text-black hover:bg-gray-200"
          }`}
        >
          <User size={16} /> Login
        </button>

        {/* Subscribe */}
        <button className="flex items-center gap-1 px-3 py-1 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors cursor-pointer text-sm sm:text-base">
          <CreditCard size={16} /> Subscribe
        </button>
      </div>
    </header>
  );
}
