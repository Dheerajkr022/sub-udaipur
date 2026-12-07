"use client";

import React from "react";
import { Phone, MessageCircle } from "lucide-react";
import { HeroSection } from "@/components/sections/HeroSection";
import { HeroText } from "@/components/sections/HeroText";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { QuickFacts } from "@/components/sections/QuickFacts";
import { AboutSection } from "@/components/sections/AboutSection";
import { AccommodationSection } from "@/components/sections/AccommodationSection";
import { AmenitiesSection } from "@/components/sections/AmenitiesSection";
import { DiningSection } from "@/components/sections/DiningSection";
import { ExperiencesSection } from "@/components/sections/ExperiencesSection";
import { LocationSection } from "@/components/sections/LocationSection";
import { RoleSection } from "@/components/sections/RoleSection";
import { EnquiryProcess } from "@/components/sections/EnquiryProcess";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { GlobalButtonHandler } from "@/components/common/GlobalButtonHandler";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#18181B]" id="home">
      <GlobalButtonHandler />

      <main className="container mx-auto px-4 lg:px-8 py-4 sm:py-6 max-w-7xl">
        {/* Editorial Resort Headline & Independence Notice */}
        <HeroText />

        {/* Hero Section & Desktop Enquiry Form Layout */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 items-start relative mb-12 sm:mb-16">
          {/* Left Column: Visuals & Specifications */}
          <div className="w-full lg:flex-1 min-w-0">
            <HeroSection />
            <QuickFacts />
          </div>

          {/* Right Column: Sticky Enquiry Desk (Desktop) */}
          <aside className="hidden lg:block lg:w-[380px] xl:w-[420px] shrink-0">
            <div className="sticky top-28" id="enquiry-desktop">
              <EnquiryForm />
            </div>
          </aside>
        </div>

        {/* Accommodations Showcase */}
        <div className="w-full">
          <AccommodationSection />
          <AmenitiesSection />
          <DiningSection />
          <ExperiencesSection />
          <EnquiryProcess />
          <FaqSection />
          <AboutSection />

          {/* Mobile & Tablet In-flow Enquiry Form */}
          <div className="block lg:hidden mb-16 mt-8" id="enquiry">
            <EnquiryForm />
          </div>

          <LocationSection />
          <RoleSection />
          <CtaBanner />
        </div>
      </main>

      {/* Mobile Quick Call Button (Right Side) */}
      <div className="lg:hidden fixed top-1/2 right-0 -translate-y-1/2 z-40 flex flex-col">
        <a
          href={`tel:${"+91 62673 90465".replace(/\s+/g, "")}`}
          className="relative flex flex-col bg-gradient-to-b from-[#E0BC75] via-[#C59B4B] to-[#9E7830] text-[#071B15] shadow-[0_8px_24px_rgba(184,147,78,0.5)] rounded-l-lg overflow-hidden border border-[#F5E1A4]/80 border-r-0 hover:-translate-x-1 active:scale-95 transition-all duration-300 group"
          aria-label="Call Udaipur Gateway"
        >
          <div className="flex justify-center pt-2 pb-0.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0D2E24] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0D2E24]" />
            </span>
          </div>
          <div
            className="flex items-center justify-center py-2.5 px-2 text-[#071B15] font-mono font-extrabold text-[11px] tracking-[0.22em] uppercase"
            style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
          >
            CALL NOW
          </div>
          <div className="flex justify-center py-2.5 px-2 bg-[#0D2E24] text-[#E0BC75] border-t border-[#F5E1A4]/30">
            <Phone className="h-4 w-4 animate-phone-ring" />
          </div>
        </a>
      </div>

      {/* Desktop Floating WhatsApp Widget */}
      <a
        href="https://wa.me/916267390465?text=Hi!%20I%20have%20a%20question%20about%20the%20general%20property%20information%20displayed%20on%20Udaipur%20Gateway."
        target="_blank"
        rel="noopener noreferrer"
        className="hidden lg:flex fixed bottom-6 right-6 z-50 w-13 h-13 rounded-full bg-[#0D2E24] text-[#D4AF67] border border-[#B8934E]/60 items-center justify-center shadow-xl hover:scale-105 transition-all group"
        aria-label="Chat on WhatsApp with Udaipur Gateway"
      >
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#25D366] rounded-full border-2 border-white animate-pulse" />
        <MessageCircle className="w-6 h-6 text-[#25D366] group-hover:scale-110 transition-transform" />
      </a>
    </div>
  );
}
