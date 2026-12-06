"use client";

import React from "react";
import { BedDouble, Utensils, Mountain, Compass, ExternalLink } from "lucide-react";

export function HeroText() {
  return (
    <div className="flex flex-col pt-1 sm:pt-6 pb-6 md:pb-10 relative z-10 text-left border-b border-[#E8E2D8]/60 mb-8 sm:mb-12">
      {/* Editorial Eyebrow */}
      <div className="flex items-center gap-2.5 sm:gap-3 mb-3.5 pr-12 md:pr-0">
        <span className="w-5 sm:w-10 h-[1px] bg-[#B8934E] shrink-0" />
        <span className="text-[10px] sm:text-xs font-semibold tracking-[0.14em] sm:tracking-[0.25em] text-[#B8934E] uppercase">
          HILLSIDE DESTINATION • ARAVALLI HILLS
        </span>
      </div>

      {/* Main Display Headline */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-5">
        <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-serif text-[#111827] tracking-tight leading-[1.08]">
          The Ananta, <span className="text-[#B8934E] italic font-serif font-normal">Udaipur</span>
        </h1>
        <div className="lg:text-right lg:max-w-xs">
          <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-[#71717A] font-medium">
            Property Information & Details
          </p>
        </div>
      </div>

      {/* Hero Independence Notice Block */}
      <div className="hidden md:block bg-[#FAF8F5] border border-[#E8E2D8] rounded-xs p-4 sm:p-5 mb-6 text-xs sm:text-sm text-[#4B5563] leading-relaxed">
        <div className="font-serif font-bold text-sm sm:text-base text-[#111827] mb-1.5">
          Independent Property Information Guide
        </div>
        <p className="mb-2">
          This page is published by Udaipur Gateway, operated by Nothing Like Travel LLP. We are an independent information website and are not owned, operated, sponsored, authorised or endorsed by the property or its owner/operator. We do not check live room availability, provide live rates, take bookings, confirm reservations or collect accommodation payments. For current availability, rates, reservations, cancellations and official property services, contact the property directly through its official website or contact channels.
        </p>
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E8E2D8]/80 text-[11px] text-[#71717A]">
          <span>Property names and trademarks belong to their respective owners.</span>
          <a
            href="https://www.anantahotels.com/ananta-hotels-udaipur/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#8F6E2E] hover:text-[#0D2E24] font-medium underline inline-flex items-center gap-1"
          >
            Visit the official property website <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Narrative Subtitle Description */}
      <p className="text-sm sm:text-base md:text-lg text-[#52525B] max-w-3xl leading-relaxed mb-4 sm:mb-5 font-light">
        Independent guide to rooms, facilities, dining and nearby attractions.
      </p>

      {/* Compact Single-Line Category Index */}
      <div className="grid grid-cols-4 gap-1.5 sm:gap-3 pt-4 border-t border-[#E8E2D8]">
        {[
          { href: "#rooms", label: "Rooms", icon: BedDouble },
          { href: "#amenities", label: "Facilities", icon: Mountain },
          { href: "#dining", label: "Dining", icon: Utensils },
          { href: "#location", label: "Location", icon: Compass },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.href}
              href={item.href}
              className="group px-1.5 sm:px-3.5 py-2 sm:py-2.5 rounded-sm bg-white/80 hover:bg-white border border-[#E8E2D8] hover:border-[#B8934E]/60 transition-all duration-200 shadow-xs flex items-center justify-center gap-1 sm:gap-2"
            >
              <Icon className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#B8934E] shrink-0" />
              <span className="text-[11px] sm:text-xs font-serif font-semibold text-[#18181B] group-hover:text-[#B8934E] transition-colors truncate">
                {item.label}
              </span>
            </a>
          );
        })}
      </div>
    </div>
  );
}
