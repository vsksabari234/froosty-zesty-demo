import { ArrowUpRight, Instagram, MessageCircle, Phone } from 'lucide-react';
import {
  BRAND_LOGO,
  BUSINESS_CONTACTS,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  LOCATION_REFERENCE,
} from '../data/frostyData';
import { buildTelUrl, formatIndianPhone } from '../utils/whatsapp';

interface FooterProps {
  onOpenWhatsApp: () => void;
}

export function Footer({ onOpenWhatsApp }: FooterProps) {
  return (
    <footer className="bg-[#1E120D] text-[#FAF5EE] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#FAF5EE]/14">
          {/* Brand */}
          <div className="md:col-span-5">
            <a href="#top" className="inline-flex items-center gap-3">
              <img
                src={BRAND_LOGO}
                alt="Frosty Zesty official logo"
                className="w-12 h-12 rounded-full object-cover bg-[#09090B] ring-1 ring-[#F4BE37]/40"
              />
              <div>
                <span className="font-display text-2xl sm:text-3xl tracking-[-0.02em] block leading-none">
                  Frosty Zesty
                </span>
                <span className="font-hand text-xl text-[#F4BE37] tracking-wide block mt-1">
                  SIP • SCOOP • SMILE!
                </span>
              </div>
            </a>
            <p className="mt-4 text-sm leading-[1.7] text-[#E6D8C7]/85 max-w-sm">
              {LOCATION_REFERENCE}. Ice cream, falooda, milkshakes, mojitos, fresh juice, golden fries, chicken specials &amp; special occasion orders.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs uppercase tracking-[0.16em] text-[#F4BE37] font-medium mb-4">
              Menu &amp; Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E6D8C7]">
              <li><a href="#menu" className="hover:text-[#FAF5EE] transition-colors">Signature Menu</a></li>
              <li><a href="#experience" className="hover:text-[#FAF5EE] transition-colors">Experience</a></li>
              <li><a href="#occasions" className="hover:text-[#FAF5EE] transition-colors">Special Occasion Orders</a></li>
              <li><a href="#about" className="hover:text-[#FAF5EE] transition-colors">About Frosty Zesty</a></li>
              <li><a href="#contact" className="hover:text-[#FAF5EE] transition-colors">Contact &amp; Location</a></li>
            </ul>
          </div>

          {/* Contacts & Social */}
          <div className="md:col-span-4">
            <h3 className="text-xs uppercase tracking-[0.16em] text-[#F4BE37] font-medium mb-4">
              Contact Numbers
            </h3>
            <ul className="space-y-2 text-sm text-[#E6D8C7]">
              {BUSINESS_CONTACTS.map((person) => (
                <li key={person.phone} className="flex items-center justify-between gap-4 max-w-xs">
                  <span>{person.name}</span>
                  <a
                    href={buildTelUrl(person.phone)}
                    className="tabular-nums text-[#FAF5EE] hover:text-[#F4BE37] inline-flex items-center gap-1.5 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{formatIndianPhone(person.phone)}</span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenWhatsApp}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#2D7A5B] text-[#FAF5EE] text-xs font-medium hover:bg-[#3A946F] transition-colors min-h-[40px]"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>WhatsApp</span>
              </button>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#FAF5EE]/25 text-[#FAF5EE] text-xs font-medium hover:bg-[#FAF5EE] hover:text-[#2A1A14] transition-colors min-h-[40px]"
              >
                <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{INSTAGRAM_HANDLE}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Closing Quote & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-display italic text-xl sm:text-2xl text-[#F6DCE0]">
            “Life is better with a little sweetness.”
          </p>
          <p className="text-xs text-[#E6D8C7]/75">
            © {new Date().getFullYear()} Frosty Zesty. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
