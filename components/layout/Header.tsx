"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Phone, MessageCircle, Menu, X, ArrowUpRight, HelpCircle } from "lucide-react";

const WHATSAPP_NUMBER = "916267390465";
const PHONE_NUMBER = "+91 62673 90465";

const homeNavLinks = [
  { label: "About Hotel", href: "/#about" },
  { label: "Residences & Suites", href: "/#rooms" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Overview", href: "/#overview" },
  { label: "Facilities", href: "/#amenities" },
  { label: "Dining", href: "/#dining" },
  { label: "Experiences", href: "/#things-to-do" },
  { label: "Nearby", href: "/#nearby" },
  { label: "Location", href: "/#location" },
];

const secondaryNavLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Disclaimer", href: "/disclaimer" },
  { label: "Contact Us", href: "/contact" },
];

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isMainPage = pathname === "/";
  const mobileNavLinks = isMainPage ? homeNavLinks : secondaryNavLinks;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false);
    };
    if (isMobileMenuOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      {/* Top Luxury Announcement Bar (Desktop) */}
      <div className="bg-[#0D2E24] text-[#E8E2D8] text-[11px] sm:text-xs tracking-wider uppercase py-2 px-4 lg:px-8 border-b border-[#185241]/40 hidden md:block">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#B8934E]" />
            <span className="text-[#D4AF67] text-[11px] font-medium tracking-normal normal-case">
              INDEPENDENT PROPERTY INFORMATION &nbsp;|&nbsp; GENERAL ENQUIRIES ONLY &nbsp;|&nbsp; NO BOOKINGS OR PAYMENTS ON THIS WEBSITE
            </span>
          </div>

          <div className="flex items-center gap-6">
            <span className="text-[#E8E2D8]/60 text-[11px] font-mono">UDAIPUR GATEWAY ENQUIRY DESK:</span>
            <a
              href={`tel:${PHONE_NUMBER.replace(/\s+/g, "")}`}
              className="flex items-center gap-1.5 text-white hover:text-[#D4AF67] transition-colors font-medium tracking-normal text-xs"
            >
              <Phone className="w-3 h-3 text-[#B8934E] animate-phone-ring" />
              <span>{PHONE_NUMBER}</span>
            </a>
            <span className="text-[#E8E2D8]/30">|</span>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi!%20I%20have%20a%20question%20about%20the%20general%20property%20information%20displayed%20on%20Udaipur%20Gateway.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[#D4AF67] hover:text-white transition-colors font-medium text-xs normal-case tracking-normal"
            >
              <MessageCircle className="w-3 h-3 text-[#25D366]" />
              <span>WhatsApp Udaipur Gateway</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Brand & Contact Bar */}
      <header className="relative z-50 md:bg-white md:border-b md:border-[#E8E2D8]">
        <div className="hidden md:flex container mx-auto px-4 lg:px-8 py-4 items-center justify-between">
          {/* Brand Monogram & Title (Desktop & Tablet only) */}
          <Link
            href="/"
            className="flex items-center gap-3.5 group focus-visible:outline-none"
          >
            <div className="relative w-11 h-11 rounded-xs overflow-hidden shrink-0 border border-[#B8934E]/30 group-hover:border-[#B8934E] transition-colors bg-[#0D2E24] shadow-xs">
              <Image
                src="/logo.png"
                alt="Udaipur Gateway Logo"
                fill
                className="object-contain p-1"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl lg:text-2xl font-bold tracking-[0.14em] font-serif text-[#111827] leading-none mb-1 group-hover:text-[#B8934E] transition-colors">
                UDAIPUR GATEWAY
              </span>
              <span className="text-[10px] uppercase text-[#71717A] font-mono tracking-[0.2em]">
                Independent Travel Information & Enquiry Service
              </span>
            </div>
          </Link>

          {/* Desktop Right Actions */}
          <div className="hidden md:flex items-center gap-4 lg:gap-6">
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8F6E2E]">
                Need General Property Information?
              </span>
              <a
                href={`tel:${PHONE_NUMBER.replace(/\s+/g, "")}`}
                className="flex items-center gap-1.5 text-[#111827] font-semibold hover:text-[#B8934E] transition-colors text-sm lg:text-base mt-0.5"
              >
                <Phone className="w-3.5 h-3.5 text-[#B8934E] animate-phone-ring" />
                <span>{PHONE_NUMBER}</span>
              </a>
            </div>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi!%20I%20have%20a%20question%20about%20the%20general%20property%20information%20displayed%20on%20Udaipur%20Gateway.`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xs border border-[#25D366]/40 hover:border-[#25D366] bg-[#25D366]/5 hover:bg-[#25D366]/10 text-[#15803D] text-xs font-semibold uppercase tracking-wider flex items-center gap-2 transition-all shadow-xs"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
              <span>WhatsApp</span>
            </a>

            <a
              href={`tel:${PHONE_NUMBER.replace(/\s+/g, "")}`}
              className="px-5 py-2.5 rounded-xs bg-[#0D2E24] hover:bg-[#185241] text-white text-xs font-semibold uppercase tracking-[0.15em] transition-all duration-300 shadow-xs flex items-center gap-2 group"
            >
              <span>Send Enquiry</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF67] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden absolute top-4 right-4 z-50 w-9 h-9 flex items-center justify-center bg-white text-[#0D2E24] hover:bg-[#FAF8F5] rounded-xs focus:outline-none transition-colors border border-[#E8E2D8] shadow-xs cursor-pointer"
          onClick={() => setIsMobileMenuOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={isMobileMenuOpen}
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Mobile Right-to-Left Sidebar Drawer */}
        <div
          className={`md:hidden fixed inset-0 z-50 transition-opacity duration-300 ${
            isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
          aria-hidden={!isMobileMenuOpen}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/45 backdrop-blur-[2px]"
            onClick={() => setIsMobileMenuOpen(false)}
          />

          {/* Slide-over Panel */}
          <aside
            className={`absolute top-0 right-0 bottom-0 w-72 max-w-[82vw] bg-white border-l border-[#E8E2D8] shadow-2xl flex flex-col justify-between p-5 transition-transform duration-300 ease-out ${
              isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
            }`}
          >
            <div>
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#E8E2D8]">
                <span className="font-serif font-bold text-sm tracking-[0.14em] text-[#0D2E24] uppercase">
                  Menu
                </span>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-8 h-8 flex items-center justify-center rounded-xs border border-[#E8E2D8] text-[#0D2E24] hover:bg-[#FAF8F5] transition-colors cursor-pointer"
                  aria-label="Close navigation menu"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="flex flex-col divide-y divide-[#E8E2D8]/60">
                {mobileNavLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-xs font-mono uppercase tracking-wider text-[#18181B] hover:text-[#B8934E] py-3 transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-[#E8E2D8] space-y-2.5">
              <a
                href={`tel:${PHONE_NUMBER.replace(/\s+/g, "")}`}
                className="w-full py-2.5 rounded-xs bg-[#FAF8F5] border border-[#E8E2D8] text-[#111827] text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <Phone className="w-3.5 h-3.5 text-[#B8934E]" />
                <span>Call {PHONE_NUMBER}</span>
              </a>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi!%20I%20have%20a%20question%20about%20the%20general%20property%20information%20displayed%20on%20Udaipur%20Gateway.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-xs bg-[#25D366] text-white text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp Udaipur Gateway</span>
              </a>

              <a
                href={`tel:${PHONE_NUMBER.replace(/\s+/g, "")}`}
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full py-2.5 rounded-xs bg-[#0D2E24] text-white text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <span>Send Enquiry</span>
              </a>
            </div>
          </aside>
        </div>
      </header>
    </>
  );
}
