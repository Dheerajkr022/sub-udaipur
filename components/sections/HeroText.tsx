"use client";

import React from "react";
import { BedDouble, Utensils, Mountain, Flower2, ExternalLink } from "lucide-react";

function BinocularsIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 10h4" />
      <path d="M19 7V4a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3" />
      <path d="M8 7V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v3" />
      <circle cx="6" cy="14" r="4" />
      <circle cx="18" cy="14" r="4" />
    </svg>
  );
}

export function IndependenceGuideNotice() {
  return (
    <div className="bg-[#FAF8F5] border border-[#E8E2D8] rounded-xs p-4 sm:p-5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">
      <div className="font-serif font-bold text-sm sm:text-base text-[#111827] mb-1.5">
        Independent Property Information Guide
      </div>
      <p className="mb-2">
        This page is published by Udaipur Gateway, operated by Nothing Like Travel LLP. We are an independent information website and are not owned, operated, sponsored, authorised or endorsed by The Ananta Udaipur or its owner/operator. We do not check live room availability, provide live rates, take bookings, confirm reservations or collect accommodation payments. For current availability, rates, reservations, cancellations and official property services, contact The Ananta Udaipur directly through its official website or contact channels.
      </p>
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E8E2D8]/80 text-[11px] text-[#71717A]">
        <span>Property names and trademarks belong to their respective owners.</span>
        <a
          href="https://www.anantahotels.com/ananta-hotels-udaipur/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#8F6E2E] hover:text-[#0D2E24] font-medium underline inline-flex items-center gap-1"
        >
          Visit The Ananta Udaipur official website <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
}

export function HeroText() {
  return (
    <div className="flex flex-col pt-4 sm:pt-6 pb-6 md:pb-10 relative z-10 text-left border-b border-[#E8E2D8]/60 mb-8 sm:mb-12">
      {/* Editorial Eyebrow */}
      <div className="flex items-center gap-3 mb-3.5">
        <span className="w-6 sm:w-10 h-[1px] bg-[#B8934E]" />
        <span className="text-[11px] sm:text-xs font-semibold tracking-[0.25em] text-[#B8934E] uppercase">
          HILLSIDE DESTINATION • ARAVALLI HILLS
        </span>
      </div>

      {/* Main Display Headline */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-5">
        <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-serif text-[#111827] tracking-tight leading-[1.08]">
          The Ananta, <span className="text-[#B8934E] italic font-serif font-normal">Udaipur</span>
        </h1>
        <div className="hidden lg:block lg:text-right lg:max-w-xs">
          <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-[#71717A] font-medium">
            Independent Property Information
          </p>
          <p className="text-xs text-[#8F6E2E] font-medium mt-1">
            Kodiyat Road, Bujhda, Udaipur, Rajasthan, India
          </p>
        </div>
      </div>

      {/* Hero Independence Notice Block (Desktop only; shown at bottom on mobile) */}
      <div className="hidden lg:block mb-6">
        <IndependenceGuideNotice />
      </div>

      {/* Sub-headline & Info Summary */}
      <p className="text-[15px] sm:text-lg text-[#1F2937] font-semibold tracking-wide mb-1.5">
        Info & stay details
      </p>
      <p className="text-[13px] sm:text-[15px] text-[#4B5563] max-w-2xl leading-relaxed mb-5">
        Check stay options, dining experiences and nearby attractions.
      </p>

      {/* 5 Quick Category Navigation Icons */}
      <div className="grid grid-cols-5 gap-1.5 sm:gap-4 pt-4 pb-2 border-t border-[#E8E2D8] max-w-2xl text-center">
        <a href="#rooms" className="flex flex-col items-center group cursor-pointer transition-transform hover:-translate-y-0.5">
          <BedDouble className="w-5 h-5 text-[#C5A059] mb-1.5 group-hover:scale-110 transition-transform" />
          <span className="text-[11px] sm:text-[12px] font-semibold text-[#1F2937] group-hover:text-[#C5A059] transition-colors leading-tight">
            Stay Options
          </span>
        </a>

        <a href="#dining" className="flex flex-col items-center group cursor-pointer transition-transform hover:-translate-y-0.5">
          <Utensils className="w-5 h-5 text-[#C5A059] mb-1.5 group-hover:scale-110 transition-transform" />
          <span className="text-[11px] sm:text-[12px] font-semibold text-[#1F2937] group-hover:text-[#C5A059] transition-colors leading-tight">
            Dining
          </span>
        </a>

        <a href="#things-to-do" className="flex flex-col items-center group cursor-pointer transition-transform hover:-translate-y-0.5">
          <Mountain className="w-5 h-5 text-[#C5A059] mb-1.5 group-hover:scale-110 transition-transform" />
          <span className="text-[11px] sm:text-[12px] font-semibold text-[#1F2937] group-hover:text-[#C5A059] transition-colors leading-tight">
            Experiences
          </span>
        </a>

        <a href="#location" className="flex flex-col items-center group cursor-pointer transition-transform hover:-translate-y-0.5">
          <BinocularsIcon className="w-5 h-5 text-[#C5A059] mb-1.5 group-hover:scale-110 transition-transform" />
          <span className="text-[11px] sm:text-[12px] font-semibold text-[#1F2937] group-hover:text-[#C5A059] transition-colors leading-tight">
            Nearby
          </span>
        </a>

        <a href="#amenities" className="flex flex-col items-center group cursor-pointer transition-transform hover:-translate-y-0.5">
          <Flower2 className="w-5 h-5 text-[#C5A059] mb-1.5 group-hover:scale-110 transition-transform" />
          <span className="text-[11px] sm:text-[12px] font-semibold text-[#1F2937] group-hover:text-[#C5A059] transition-colors leading-tight">
            Amenities
          </span>
        </a>
      </div>
    </div>
  );
}
