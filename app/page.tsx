"use client";
import Articles from "@/components/ui/Articles";
import FAQSection from "@/components/ui/FAQSection";
import Header from "@/components/ui/Header";
import Hero from "@/components/ui/Hero";
import Products from "@/components/ui/Products";
import { Loader } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function Page() {
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    // simulate loading
    const timer = setTimeout(() => setMounted(true), 500); // 0.5s delay
    return () => clearTimeout(timer);
  }, []);
  return (
    <main>
      {mounted ? (
        <section className="max-w-6xl mx-auto px-4 py-10">
          {/* Header */}
          <Header />

          {/* Hero */}
          <Hero />

          {/* Products */}
          <Products />

          {/* Articles */}
          <Articles />
          {/* FAQSection */}
          <FAQSection />

          {/* Footer */}
          <footer className="mt-20 py-10 text-center text-sm text-gray-500">
            © {new Date().getFullYear()} Your Brand. All rights reserved.
          </footer>
        </section>
      ) : (
        <div className="flex items-center justify-center h-screen">
          <Loader
            className={`animate-spin h-12 w-12 ${
              resolvedTheme === "dark" ? "text-gray-300" : "text-gray-500 "
            }`}
          />
        </div>
      )}
    </main>
  );
}
