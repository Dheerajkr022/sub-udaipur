import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, ExternalLink, HelpCircle } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#071B15] text-[#E8E2D8] pt-14 pb-24 lg:pb-16 border-t border-[#185241]/50">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-[#185241]/40">
          {/* Brand & Mission Column */}
          <div className="md:col-span-5 flex flex-col justify-between">
            <div>
              <Link
                href="/"
                className="flex items-center gap-3.5 group focus-visible:outline-none rounded-xs"
              >
                <div className="relative w-11 h-11 rounded-xs overflow-hidden shrink-0 border border-[#B8934E]/40 group-hover:border-[#B8934E] transition-colors bg-[#0D2E24]">
                  <Image
                    src="/logo.png"
                    alt="Udaipur Gateway Logo"
                    fill
                    className="object-contain p-1"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-bold tracking-[0.12em] font-serif text-white leading-none mb-1 group-hover:text-[#D4AF67] transition-colors">
                    UDAIPUR GATEWAY
                  </span>
                  <span className="text-[10px] text-[#D4AF67] font-mono uppercase tracking-[0.2em]">
                    Independent Travel Information & Enquiry Service
                  </span>
                </div>
              </Link>

              <p className="text-xs text-[#E8E2D8]/70 leading-relaxed mt-4 max-w-sm font-light">
                An independent travel information and enquiry service offering general property information, accommodation overviews, facilities guidance and local attractions for hillside resort stays and Rajasthan’s lake city.
              </p>

              <div className="mt-4">
                <a
                  href="#enquiry"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#B8934E] hover:bg-[#A38038] text-white text-[11px] font-mono uppercase tracking-wider rounded-xs transition-colors font-medium"
                >
                  <HelpCircle className="w-3.5 h-3.5 text-white" />
                  <span>ASK UDAIPUR GATEWAY A GENERAL QUESTION</span>
                </a>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#185241]/40 text-xs text-[#E8E2D8]/60 space-y-1">
              <p>
                Operated by <strong className="text-white">Nothing Like Travel LLP</strong>
              </p>
              <p className="font-mono text-[#D4AF67]">GSTIN: 09AAZFN6228N1Z7</p>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-3">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#D4AF67] block mb-4">
              Explore Platform
            </span>
            <ul className="space-y-2.5 text-xs text-[#E8E2D8]/80">
              <li>
                <Link href="/" className="hover:text-[#D4AF67] transition-colors">
                  Home / Overview
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#D4AF67] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-[#D4AF67] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#D4AF67] transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="hover:text-[#D4AF67] transition-colors">
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#D4AF67] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li className="pt-2">
                <a
                  href="https://www.anantahotels.com/ananta-hotels-udaipur/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D4AF67] hover:underline flex items-center gap-1.5"
                >
                  <span>Visit the official property website</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#D4AF67] block mb-4">
              Contact Udaipur Gateway
            </span>
            <div className="space-y-3.5 text-xs text-[#E8E2D8]/80">
              <a
                href="tel:+916267390465"
                className="flex items-center gap-2.5 hover:text-[#D4AF67] transition-colors"
              >
                <div className="w-7 h-7 rounded-xs bg-[#0D2E24] border border-[#185241] flex items-center justify-center text-[#D4AF67] shrink-0">
                  <Phone className="w-3.5 h-3.5 animate-phone-ring" />
                </div>
                <span>+91 62673 90465</span>
              </a>

              <a
                href="mailto:info@udaipurgateway.com"
                className="flex items-center gap-2.5 hover:text-[#D4AF67] transition-colors"
              >
                <div className="w-7 h-7 rounded-xs bg-[#0D2E24] border border-[#185241] flex items-center justify-center text-[#D4AF67] shrink-0">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                <span>info@udaipurgateway.com</span>
              </a>

              <div className="flex items-start gap-2.5 text-[#E8E2D8]/70 pt-1">
                <div className="w-7 h-7 rounded-xs bg-[#0D2E24] border border-[#185241] flex items-center justify-center text-[#D4AF67] shrink-0 mt-0.5">
                  <MapPin className="w-3.5 h-3.5" />
                </div>
                <div className="leading-relaxed">
                  <strong className="text-white block font-normal">Registered Office:</strong>
                  331 CATANIA, Sector 78, Mahagun Moderne, Noida, Gautambuddha Nagar, Uttar Pradesh 201301
                </div>
              </div>

              <div className="text-[11px] text-[#E8E2D8]/60 pl-9">
                Service area: Udaipur, Rajasthan
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Copyright Bar */}
        <div className="pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-[11px] text-[#E8E2D8]/60">
          <p>© {currentYear} Nothing Like Travel LLP. All Rights Reserved.</p>
          <p className="text-center md:text-right">
            Independent property information website. We are not the owner, operator or official representative of the property.
          </p>
        </div>
      </div>

      {/* Fixed Mobile Bottom Call & WhatsApp Action Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#071B15]/95 backdrop-blur-md border-t border-[#B8934E]/40 px-2.5 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-4px_20px_rgba(0,0,0,0.35)]">
        <div className="grid grid-cols-2 gap-2.5 max-w-lg mx-auto">
          {/* Call Now Button */}
          <a
            href="tel:+916267390465"
            className="flex items-center justify-center gap-2 px-2.5 py-2 rounded-lg bg-gradient-to-b from-[#DFB75F] via-[#C19234] to-[#8F6516] border border-[#F5E0A0]/90 shadow-md active:scale-[0.98] transition-transform text-white"
            aria-label="Call Udaipur Gateway"
          >
            <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-[1.5px] border-white/85 flex items-center justify-center shrink-0">
              <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-white text-white animate-phone-ring" />
            </span>
            <span className="min-w-0 text-left">
              <span className="block font-bold text-[13px] sm:text-sm leading-tight tracking-tight drop-shadow-xs">
                Call Now
              </span>
              <span className="block text-[9.5px] sm:text-[10px] text-white/95 font-medium leading-tight truncate">
                General Enquiry Desk
              </span>
            </span>
          </a>

          {/* Chat on WhatsApp Button */}
          <a
            href="https://wa.me/916267390465?text=Hi!%20I%20have%20a%20question%20about%20the%20general%20property%20information%20displayed%20on%20Udaipur%20Gateway."
            target="_blank"
            rel="noopener noreferrer"
            className="relative flex items-center justify-center gap-2 px-2.5 py-2 rounded-lg bg-gradient-to-b from-[#25D366] via-[#17A248] to-[#0D7531] border border-[#D4F5A6]/90 shadow-md active:scale-[0.98] transition-transform text-white"
            aria-label="Chat on WhatsApp with Udaipur Gateway"
          >
            <span className="absolute -top-1.5 -left-1.5 w-4 h-4 rounded-full bg-red-600 border border-white text-[9px] font-bold text-white flex items-center justify-center shadow-xs">
              1
            </span>
            <svg
              viewBox="0 0 32 32"
              className="w-6 h-6 sm:w-7 sm:h-7 shrink-0 fill-current text-white"
              aria-hidden="true"
            >
              <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.25.588 4.445 1.706 6.382L3.1 28.996l6.783-1.78a12.74 12.74 0 0 0 6.121 1.56h.005c7.058 0 12.797-5.74 12.797-12.8 0-3.42-1.332-6.635-3.75-9.054a12.717 12.717 0 0 0-9.052-3.722zm0 23.418h-.004a10.6 10.6 0 0 1-5.405-1.48l-.388-.23-4.025 1.056 1.074-3.924-.252-.402a10.562 10.562 0 0 1-1.622-5.638c0-5.855 4.765-10.62 10.625-10.62 2.838 0 5.505 1.105 7.51 3.112a10.556 10.556 0 0 1 3.11 7.512c0 5.855-4.765 10.614-10.623 10.614zm5.825-7.954c-.319-.16-1.888-.932-2.18-1.038-.293-.107-.505-.16-.718.16-.213.319-.824 1.038-1.01 1.251-.186.213-.372.24-.691.08-.319-.16-1.348-.497-2.567-1.585-.949-.846-1.59-1.89-1.776-2.21-.186-.319-.02-.491.14-.65.144-.143.319-.372.478-.558.16-.186.213-.319.319-.532.106-.213.053-.399-.027-.558-.08-.16-.718-1.73-.984-2.368-.259-.622-.522-.538-.718-.548l-.611-.011c-.213 0-.558.08-.851.399-.293.319-1.117 1.091-1.117 2.66 0 1.569 1.143 3.085 1.303 3.298.16.213 2.25 3.436 5.45 4.817.761.329 1.356.525 1.819.672.764.243 1.46.209 2.01.127.613-.092 1.888-.771 2.154-1.516.266-.745.266-1.383.186-1.516-.08-.133-.292-.213-.611-.372z" />
            </svg>
            <span className="min-w-0 text-left">
              <span className="block font-bold text-[13px] sm:text-sm leading-tight tracking-tight drop-shadow-xs truncate">
                Chat on WhatsApp
              </span>
              <span className="block text-[9.5px] sm:text-[10px] text-white/95 font-medium leading-tight truncate">
                Quick Enquiry & Assistance
              </span>
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
