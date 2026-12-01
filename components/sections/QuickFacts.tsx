"use client";

import React from "react";

export function QuickFacts() {
  const facts = [
    { label: "Property Type", value: "Hillside Nature Retreat" },
    { label: "Location", value: "Udaipur, Rajasthan" },
    { label: "Setting", value: "Aravalli Hills & Valley Surroundings" },
    { label: "Accommodation", value: "Villas, Cottages & Suites" },
    { label: "Suitable For", value: "Families, Couples & Wellness" },
    { label: "Area", value: "Kodiyat Road, Bujhda, Udaipur" },
  ];

  return (
    <section id="overview" className="block mb-10 sm:mb-14 scroll-mt-28 md:scroll-mt-36">
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4">
        {facts.map((fact, idx) => (
          <div
            key={idx}
            className="p-3 sm:p-4 flex flex-col justify-center text-center bg-white border border-[#E8E2D8] hover:border-[#B8934E]/60 rounded-sm shadow-xs hover:shadow-sm transition-all duration-300 group"
          >
            <span className="text-[10px] font-mono font-semibold text-[#B8934E] uppercase tracking-wider mb-1">
              {fact.label}
            </span>
            <span className="text-xs sm:text-sm font-serif font-semibold text-[#111827] leading-snug">
              {fact.value}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
