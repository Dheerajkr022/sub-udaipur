"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  X,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Calendar,
  BedDouble,
  User,
  Baby,
  Search,
  ArrowRight,
  Phone,
  Sparkles,
} from "lucide-react";
import { accommodations } from "@/components/sections/AccommodationSection";

function formatDisplayDate(dateStr: string) {
  if (!dateStr) return "Select date";
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  } catch {
    return dateStr;
  }
}

const galleryImages = [
  "/ananta-photos-2/Udaipur/Ananta_Udaipur_Sep22_Day_03_Golf_Suite_0165-HDR_w5re8z.webp",
  "/ananta-photos/Udaipur/Premium Wooden Cottage with Bathtub/Room1_9_51c23ea1.webp",
  "/ananta-photos/Udaipur/Executive Suites/Executive_Suite_Bedroom_(Photo-2).jpg",
  "/ananta-photos/Udaipur/Luxury Cottage/Ananta_Udaipur_Fotowalah-25_ulgb9q.webp",
  "/ananta-photos/Udaipur/Presidential Villa/Presidential_suite_pool_at_ananta_udaipur_suites_in_Udaipur_i2ocjh_dvi4lj.jpg",
  "/ananta-photos/Udaipur/Grand Suites/Grand_Suite_Bedroom_(Photo-4).jpg",
  "/ananta-photos/Udaipur/Ananta Villa/Ananta_Udaipur_Sep22_Day_03_Golf_Suite_0315-HDR-Edit_hi2yh2.jpg",
  "/ananta-photos/Udaipur/Chairman Villa/Ananta_Udaipur_Fotowalah-36_ucdcjn.webp",
];

const sliderImages = [
  {
    url: "/ananta-photos-2/Udaipur/Ananta_Udaipur_Sep22_Day_03_Golf_Suite_0165-HDR_w5re8z.webp",
    caption: "The Ananta Panoramic Hillside Sanctuary",
    tag: "Resort Grounds",
  },
  {
    url: "/ananta-photos-2/Udaipur/Ananta_Udaipur_Sep22_Day_03_Golf_Suite_0189-HDR-Edit_kbubnr.webp",
    caption: "Verdant Aravalli Valleys & Balinese Architecture",
    tag: "Hillside Vistas",
  },
  {
    url: "/ananta-photos-2/Udaipur/Ananta_Udaipur_Sep22_Day_03_Golf_Suite_0249-HDR_rudspd.webp",
    caption: "Refined Dining & Sunset Terrace",
    tag: "Dining Terraces",
  },
  {
    url: "/ananta-photos/Udaipur/Presidential Villa/Presidential_suite_pool_at_ananta_udaipur_suites_in_Udaipur_i2ocjh_dvi4lj.jpg",
    caption: "Signature Presidential Villa with Private Pool",
    tag: "Private Pool Villa",
  },
  {
    url: "/ananta-photos/Udaipur/Luxury Cottage/Ananta_Udaipur_Fotowalah-25_ulgb9q.webp",
    caption: "Balinese Luxury Cottage with Open-Air Shower",
    tag: "Luxury Cottage",
  },
  {
    url: "/ananta-photos/Udaipur/Ananta Villa/Ananta_Udaipur_Sep22_Day_03_Golf_Suite_0315-HDR-Edit_hi2yh2.jpg",
    caption: "Ananta Villa Private Residence & Pool Deck",
    tag: "Estate Villa",
  },
  {
    url: "/ananta-photos/Udaipur/Chairman Villa/Ananta_Udaipur_Fotowalah-36_ucdcjn.webp",
    caption: "Chairman Villa Grand Pavilion & Gardens",
    tag: "Chairman Estate",
  },
];

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAvailabilityPopupOpen, setIsAvailabilityPopupOpen] = useState(false);
  const [checkInDate, setCheckInDate] = useState("");
  const [checkOutDate, setCheckOutDate] = useState("");
  const [rooms, setRooms] = useState(1);
  const [adults, setAdults] = useState(2);
  const [kids, setKids] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
  };

  const prevSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentSlide((prev) => (prev - 1 + sliderImages.length) % sliderImages.length);
  };

  return (
    <>
      <section id="gallery" className="mb-12 scroll-mt-28 relative">
        {/* Editorial Photo Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 md:gap-4 h-[380px] sm:h-[460px] md:h-[540px]">
          {/* Main Cinematic Frame */}
          <div className="lg:col-span-8 bg-[#0D2E24] rounded-sm relative overflow-hidden h-full group border border-[#E8E2D8] shadow-sm">
            {sliderImages.map((slide, i) => (
              <div
                key={i}
                className={`absolute inset-0 transition-opacity duration-1000 ${
                  i === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                }`}
              >
                <Image
                  src={slide.url}
                  alt={slide.caption}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  priority={i === 0}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/30 pointer-events-none" />

                {/* Editorial Caption Tag */}
                <div className="absolute bottom-12 sm:bottom-16 left-5 sm:left-7 right-20 text-white z-20 pointer-events-none">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#0D2E24]/80 backdrop-blur-md border border-[#B8934E]/40 text-[#D4AF67] text-[10px] uppercase font-mono tracking-widest rounded-xs mb-2">
                    <Sparkles className="w-2.5 h-2.5" />
                    <span>{slide.tag}</span>
                  </div>
                  <h3 className="text-base sm:text-xl md:text-2xl font-serif text-white/95 font-medium leading-snug drop-shadow-sm">
                    {slide.caption}
                  </h3>
                </div>
              </div>
            ))}

            {/* Slider Navigation Arrows */}
            <div className="absolute top-5 right-5 z-20 flex items-center gap-2">
              <button
                onClick={prevSlide}
                className="w-9 h-9 rounded-sm bg-black/40 hover:bg-[#0D2E24] border border-white/20 text-white flex items-center justify-center transition-all cursor-pointer backdrop-blur-xs"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={nextSlide}
                className="w-9 h-9 rounded-sm bg-black/40 hover:bg-[#0D2E24] border border-white/20 text-white flex items-center justify-center transition-all cursor-pointer backdrop-blur-xs"
                aria-label="Next slide"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Slide Index Counter */}
            <div className="absolute bottom-12 sm:bottom-16 right-5 z-20 font-mono text-xs text-white/80 bg-black/50 px-3 py-1 rounded-sm border border-white/10 backdrop-blur-xs">
              <span className="text-[#D4AF67] font-bold">
                {String(currentSlide + 1).padStart(2, "0")}
              </span>
              <span className="mx-1 text-white/40">/</span>
              <span>{String(sliderImages.length).padStart(2, "0")}</span>
            </div>
          </div>

          {/* Secondary Editorial Diptych (Desktop) */}
          <div className="hidden lg:grid grid-rows-2 gap-3 md:gap-4 lg:col-span-4 h-full">
            <div className="bg-[#FAF8F5] rounded-sm relative overflow-hidden group border border-[#E8E2D8] shadow-xs">
              <Image
                src={galleryImages[1]}
                alt="Premium Wooden Cottage with Bathtub"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-4 text-white z-10">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#D4AF67] block">
                  Verified Category
                </span>
                <span className="text-sm font-serif font-medium">Premium Wooden Cottages</span>
              </div>
            </div>

            <div className="bg-[#FAF8F5] rounded-sm relative overflow-hidden group border border-[#E8E2D8] shadow-xs">
              <Image
                src={galleryImages[4]}
                alt="Presidential Villa Swimming Pool"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-4 text-white z-10">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#D4AF67] block">
                  Verified Category
                </span>
                <span className="text-sm font-serif font-medium">Presidential Pool Villas</span>
              </div>
            </div>
          </div>
        </div>

        {/* Search Bar Overlay */}
        <div className="relative -mt-8 sm:-mt-12 md:-mt-16 z-30 mx-auto w-full max-w-xl bg-white/95 backdrop-blur-xl rounded-3xl p-3.5 sm:p-5 shadow-[0_20px_50px_rgba(0,0,0,0.08)] border border-[#E5E7EB] space-y-3">
          {/* Row 1: Check-in & Check-out */}
          <div className="bg-[#F8F9FA] border border-[#E5E7EB] rounded-2xl grid grid-cols-2 divide-x divide-[#E5E7EB] overflow-hidden">
            {/* Check In */}
            <div
              onClick={(e) => {
                try {
                  (e.currentTarget.querySelector('input[type="date"]') as HTMLInputElement)?.showPicker?.();
                } catch {}
              }}
              className="relative p-3 sm:p-3.5 flex items-center justify-between hover:bg-gray-100/70 transition-colors cursor-pointer group"
            >
              <div className="flex items-center gap-2.5 min-w-0 pointer-events-none">
                <Calendar className="w-5 h-5 text-[#C5A059] shrink-0 transition-colors" />
                <div className="min-w-0">
                  <div className="text-[11px] font-medium text-gray-500 leading-tight">Check-in</div>
                  <div className="text-[13px] sm:text-[14px] font-medium text-[#111827] truncate mt-0.5">
                    {formatDisplayDate(checkInDate)}
                  </div>
                </div>
              </div>
              <ChevronDown className="w-4 h-4 text-gray-400 shrink-0 pointer-events-none ml-1" />
              <input
                id="widget-checkin"
                type="date"
                min={new Date().toISOString().split("T")[0]}
                value={checkInDate}
                onChange={(e) => setCheckInDate(e.target.value)}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
            </div>

            {/* Check Out */}
            <div
              onClick={(e) => {
                try {
                  (e.currentTarget.querySelector('input[type="date"]') as HTMLInputElement)?.showPicker?.();
                } catch {}
              }}
              className="relative p-3 sm:p-3.5 flex items-center justify-between hover:bg-gray-100/70 transition-colors cursor-pointer group"
            >
              <div className="flex items-center gap-2.5 min-w-0 pointer-events-none">
                <Calendar className="w-5 h-5 text-[#C5A059] shrink-0 transition-colors" />
                <div className="min-w-0">
                  <div className="text-[11px] font-medium text-gray-500 leading-tight">Check-out</div>
                  <div className="text-[13px] sm:text-[14px] font-medium text-[#111827] truncate mt-0.5">
                    {formatDisplayDate(checkOutDate)}
                  </div>
                </div>
              </div>
              <ChevronDown className="w-4 h-4 text-gray-400 shrink-0 pointer-events-none ml-1" />
              <input
                id="widget-checkout"
                type="date"
                min={checkInDate || new Date().toISOString().split("T")[0]}
                value={checkOutDate}
                onChange={(e) => setCheckOutDate(e.target.value)}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
            </div>
          </div>

          {/* Row 2: Rooms, Adults, Kids */}
          <div className="bg-[#F8F9FA] border border-[#E5E7EB] rounded-2xl grid grid-cols-3 divide-x divide-[#E5E7EB] overflow-hidden">
            {/* Rooms */}
            <div className="relative p-2.5 sm:p-3 flex items-center justify-between hover:bg-gray-100/70 transition-colors cursor-pointer group">
              <div className="flex items-center gap-2 min-w-0 pointer-events-none">
                <BedDouble className="w-4 h-4 sm:w-5 sm:h-5 text-[#C5A059] shrink-0 transition-colors" />
                <div className="min-w-0">
                  <div className="text-[11px] font-medium text-gray-500 leading-tight">Rooms</div>
                  <div className="text-[13px] sm:text-[14px] font-medium text-[#111827] truncate mt-0.5">{rooms}</div>
                </div>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-gray-400 shrink-0 pointer-events-none" />
              <select
                id="widget-rooms"
                value={rooms}
                onChange={(e) => setRooms(parseInt(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer bg-white text-[#111827]"
                aria-label="Select Rooms"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                  <option key={n} value={n} className="bg-white text-[#111827]">{n}</option>
                ))}
              </select>
            </div>

            {/* Adults */}
            <div className="relative p-2.5 sm:p-3 flex items-center justify-between hover:bg-gray-100/70 transition-colors cursor-pointer group">
              <div className="flex items-center gap-2 min-w-0 pointer-events-none">
                <User className="w-4 h-4 sm:w-5 sm:h-5 text-[#C5A059] shrink-0 transition-colors" />
                <div className="min-w-0">
                  <div className="text-[11px] font-medium text-gray-500 leading-tight">Adults</div>
                  <div className="text-[13px] sm:text-[14px] font-medium text-[#111827] truncate mt-0.5">{adults}</div>
                </div>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-gray-400 shrink-0 pointer-events-none" />
              <select
                id="widget-adults"
                value={adults}
                onChange={(e) => setAdults(parseInt(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer bg-white text-[#111827]"
                aria-label="Select Adults"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                  <option key={n} value={n} className="bg-white text-[#111827]">{n}</option>
                ))}
              </select>
            </div>

            {/* Kids */}
            <div className="relative p-2.5 sm:p-3 flex items-center justify-between hover:bg-gray-100/70 transition-colors cursor-pointer group">
              <div className="flex items-center gap-2 min-w-0 pointer-events-none">
                <Baby className="w-4 h-4 sm:w-5 sm:h-5 text-[#C5A059] shrink-0 transition-colors" />
                <div className="min-w-0">
                  <div className="text-[11px] font-medium text-gray-500 leading-tight">Kids</div>
                  <div className="text-[13px] sm:text-[14px] font-medium text-[#111827] truncate mt-0.5">{kids}</div>
                </div>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-gray-400 shrink-0 pointer-events-none" />
              <select
                id="widget-kids"
                value={kids}
                onChange={(e) => setKids(parseInt(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer bg-white text-[#111827]"
                aria-label="Select Kids"
              >
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                  <option key={n} value={n} className="bg-white text-[#111827]">{n}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Row 3: Action Button */}
          <button
            type="button"
            className="w-full py-3.5 sm:py-4 px-6 rounded-full bg-gradient-to-r from-[#C5A059] via-[#D4AF37] to-[#C5A059] hover:from-[#D4AF37] hover:to-[#B88A3B] text-white font-bold text-[14px] sm:text-[15px] flex items-center justify-center gap-2 shadow-lg shadow-[#C5A059]/25 transition-all cursor-pointer group"
            onClick={() => setIsAvailabilityPopupOpen(true)}
          >
            <Search className="w-4 h-4 text-white" />
            <span>Check Availability</span>
            <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Row 4: Footnote Disclaimer */}
          <div className="flex items-center justify-center gap-1.5 text-[11px] sm:text-[12px] text-gray-500 pt-1 text-center">
            <span className="w-4 h-4 rounded-full bg-[#C5A059] text-white flex items-center justify-center text-[10px] font-bold shrink-0">
              i
            </span>
            <span>Request only. Our team will share availability, pricing and stay details.</span>
          </div>
        </div>
      </section>

      {/* Availability Popup */}
      {isAvailabilityPopupOpen && (
        <div
          className="fixed inset-0 z-[110] bg-black/50 flex items-center justify-center backdrop-blur-sm p-4 md:p-8 animate-in fade-in duration-200"
          onClick={() => setIsAvailabilityPopupOpen(false)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl p-0 max-w-2xl w-full relative animate-in zoom-in-95 duration-200 overflow-hidden flex flex-col max-h-[90vh] border border-[#E5E7EB] text-[#1A202C]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b border-[#E5E7EB] flex items-center justify-between sticky top-0 bg-[#F8F9FA] z-10 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white border border-[#C5A059]/40 rounded-full flex items-center justify-center text-[#C5A059]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold font-serif text-[#111827]">Great news!</h3>
                  <p className="text-sm text-gray-500">
                    We found <strong className="text-[#A38038]">{accommodations.length} room categories</strong> for your dates.
                  </p>
                </div>
              </div>
              <button
                className="p-2 text-gray-400 hover:text-[#111827] hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
                onClick={() => setIsAvailabilityPopupOpen(false)}
                aria-label="Close popup"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto p-4 md:p-6 bg-white flex-grow">
              <div className="grid gap-4">
                {accommodations.map((acc, idx) => (
                  <div
                    key={idx}
                    className="bg-[#F8F9FA] rounded-xl p-3 flex gap-4 border border-[#E5E7EB] shadow-sm hover:border-[#C5A059]/50 transition-colors"
                  >
                    <div className="relative w-24 h-24 md:w-32 md:h-28 rounded-lg overflow-hidden shrink-0 border border-gray-200">
                      <Image
                        src={acc.images[0]}
                        alt={acc.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 96px, 128px"
                      />
                    </div>
                    <div className="flex flex-col justify-between flex-grow py-1">
                      <div>
                        <h4 className="font-bold font-serif text-[#111827] text-sm md:text-base">{acc.name}</h4>
                        <p className="text-xs text-gray-500 mt-1 line-clamp-2 md:line-clamp-none">
                          {acc.features.split(" • ").slice(0, 3).join(" • ")}
                        </p>
                      </div>
                      <div className="flex items-end justify-end mt-2">
                        <a
                          href="tel:+916267390465"
                          className="bg-[#C5A059] hover:bg-[#B88A3B] text-white font-bold h-8 px-3 md:px-4 text-xs shadow-sm cursor-pointer rounded-full flex items-center justify-center gap-1.5 transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5 animate-phone-ring shrink-0" />
                          <span>Request Stay Details</span>
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 md:p-6 border-t border-[#E5E7EB] bg-[#F8F9FA] sticky bottom-0 z-10">
              <a
                href="tel:+916267390465"
                className="w-full h-12 text-base font-bold bg-[#C5A059] hover:bg-[#B88A3B] text-white shadow-lg shadow-[#C5A059]/20 tracking-wider flex items-center justify-center gap-2 rounded-full transition-colors cursor-pointer"
              >
                <Phone className="w-4 h-4 animate-phone-ring shrink-0" />
                <span>Call to Request Stay Details</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
