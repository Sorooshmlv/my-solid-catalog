"use client";
import { BookImage, User, CreditCard } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { useTheme } from "next-themes";

export default function Header() {
  const { resolvedTheme } = useTheme();

  return (
    <header
      className={`max-w-6xl mx-auto px-4 py-4 flex justify-between items-center rounded-3xl ${
        resolvedTheme === "dark" ? "bg-gray-900" : "bg-white"
      }`}
    >
      {/* Logo */}
      <div className="inline-flex items-center gap-3">
        <BookImage size={32} />
        <span
          className={`font-bold text-lg ${
            resolvedTheme === "dark" ? "text-white" : "text-black"
          }`}
        >
          My Catalog
        </span>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4">
        {/* Theme toggle */}
        <ThemeToggle />

        {/* Login */}
        <button
          className={`flex items-center gap-1 px-3 py-1 rounded-lg transition-colors cursor-pointer ${
            resolvedTheme === "dark"
              ? "text-white hover:bg-gray-700"
              : "text-black hover:bg-gray-200"
          }`}
        >
          <User size={16} /> Login
        </button>

        {/* Subscribe */}
        <button className="flex items-center gap-1 px-3 py-1 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors cursor-pointer">
          <CreditCard size={16} /> Subscribe
        </button>
      </div>
    </header>
  );
}
