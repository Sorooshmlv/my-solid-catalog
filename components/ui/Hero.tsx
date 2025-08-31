"use client";
import Image from "next/image";
import Brand from "@/public/logo/brand.svg";
import ThemeToggle from "./ThemeToggle";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function Hero() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <section className="max-w-6xl mx-auto px-4 py-10 text-center space-y-4">
      <div className="inline-flex items-center gap-3">
        <Image src={Brand} alt="Brand" width={40} height={40} />
        <h1 className="text-3xl sm:text-4xl font-bold">
          Build, test, and grow — faster
        </h1>
      </div>
      <p
        className={`max-w-2xl mx-auto ${
          resolvedTheme === "dark" ? "text-gray-100" : "text-black "
        }`}
      >
        A modern toolkit of products and resources for designers, marketers, and
        builders.
      </p>
      <div className="flex justify-center gap-3">
        <a
          href="#products"
          className="px-5 py-2 rounded-xl bg-black text-white hover:bg-gray-800"
        >
          Explore products
        </a>
        <a
          href="#articles"
          className="px-5 py-2 rounded-xl ring-1 ring-gray-300 bg-white text-black hover:bg-gray-300"
        >
          Read articles
        </a>
      </div>
    </section>
  );
}
