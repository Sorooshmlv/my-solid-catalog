"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useTheme } from "next-themes";

const faqs = [
  {
    question: "What is this platform for?",
    answer:
      "This platform helps designers, marketers, and developers to build, test, and grow their products faster and more efficiently.",
  },
  {
    question: "How can I subscribe?",
    answer:
      "You can subscribe by clicking the Subscribe button in the header and completing the payment process. You will get access to premium features immediately.",
  },
  {
    question: "Can I integrate with other tools?",
    answer:
      "Yes! The platform provides APIs and integration options to connect with other tools you use in your workflow.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { resolvedTheme } = useTheme();

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className={`max-w-4xl mx-auto mt-16 px-4 `}>
      <h2
        className={`text-2xl font-bold mb-6 text-center ${
          resolvedTheme === "dark" ? "text-gray-100" : "text-black"
        }`}
      >
        Frequently Asked Questions
      </h2>
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            onClick={() => toggle(index)}
            className={`border rounded-lg p-4 cursor-pointer transition-colors ${
              resolvedTheme === "dark"
                ? "bg-gray-800 border-gray-700 text-gray-100"
                : "bg-white border-gray-300 text-gray-800"
            }`}
          >
            <div className="flex justify-between items-center">
              <h3 className="font-semibold">{faq.question}</h3>
              {openIndex === index ? (
                <ChevronUp
                  className={
                    resolvedTheme === "dark" ? "text-gray-300" : "text-gray-600"
                  }
                />
              ) : (
                <ChevronDown
                  className={
                    resolvedTheme === "dark" ? "text-gray-300" : "text-gray-600"
                  }
                />
              )}
            </div>
            {openIndex === index && (
              <p
                className={`mt-2 ${
                  resolvedTheme === "dark" ? "text-gray-300" : "text-gray-600"
                }`}
              >
                {faq.answer}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
