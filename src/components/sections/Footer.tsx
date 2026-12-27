import React from 'react';
import {
  ArrowUp,
  Clock,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { BRAND_INFO, NAV_ITEMS } from '@/src/data/salonData';
import { buildGeneralWhatsAppUrl } from '@/src/lib/booking';

const FEATURED_SERVICES = [
  'Bridal Makeup',
  'Hair Botox',
  'Keratin',
  'Hydra Facial',
  'Hairstyling',
  "Men's Classic Haircut",
  'Pedicure & Feet Massage',
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-[#C9A46B]/22 bg-[#120609] pt-20 pb-24 text-[#F5EFE8]">
      <div className="relative z-10 mx-auto max-w-[1320px] px-6 md:px-10 lg:px-12">
        {/* Top Brand Statement + Back to Top */}
        <div className="flex flex-col items-start justify-between gap-8 border-b border-[#F5EFE8]/12 pb-14 md:flex-row md:items-end">
          <div>
            <p className="font-brand text-3xl font-medium tracking-[0.14em] text-[#E7D2AE] uppercase sm:text-4xl md:text-5xl">
              {BRAND_INFO.name}
            </p>
            <p className="mt-2.5 font-sans text-[11px] font-normal tracking-[0.34em] text-[#C9A46B] uppercase">
              {BRAND_INFO.descriptor}
            </p>
            <p className="mt-4 font-serif text-xl font-normal italic tracking-[0.015em] text-[#C8B8B3] sm:text-2xl">
              The art of beauty. The luxury of self-care.
            </p>
          </div>

          <a
            href="#home"
            className="btn-sheen group inline-flex shrink-0 items-center gap-2.5 border border-[#C9A46B]/55 px-5 py-3 font-brand text-[10px] font-medium tracking-[0.26em] text-[#E7D2AE] uppercase transition-colors duration-300 hover:border-[#C9A46B] hover:bg-[#C9A46B] hover:text-[#120609]"
          >
            <span className="relative z-10">Back to Top</span>
            <ArrowUp
              className="relative z-10 h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
              strokeWidth={1.8}
            />
          </a>
        </div>

        {/* Footer Grid */}
        <div className="grid grid-cols-1 gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <h3 className="font-brand text-[10.5px] font-medium tracking-[0.26em] text-[#D4AA58] uppercase">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="font-sans text-xs font-medium tracking-[0.16em] text-[#C4B3AE] uppercase transition-colors hover:text-[#E7D2AE]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-brand text-[10.5px] font-medium tracking-[0.26em] text-[#D4AA58] uppercase">
              Signature Services
            </h3>
            <ul className="mt-5 space-y-3">
              {FEATURED_SERVICES.map((name) => (
                <li key={name}>
                  <a
                    href="#service-catalogue"
                    className="font-sans text-sm text-[#C4B3AE] transition-colors hover:text-[#E7D2AE]"
                  >
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-brand text-[10.5px] font-medium tracking-[0.26em] text-[#D4AA58] uppercase">
              Visit the Studio
            </h3>
            <div className="mt-5 space-y-4 font-sans text-sm text-[#C4B3AE]">
              <p className="flex items-start gap-3 leading-relaxed">
                <MapPin
                  className="mt-1 h-4 w-4 shrink-0 text-[#C9A46B]"
                  strokeWidth={1.6}
                />
                <span>
                  {BRAND_INFO.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </p>
              <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.16em] text-[#E7D2AE] uppercase">
                <Clock className="h-4 w-4 shrink-0 text-[#C9A46B]" strokeWidth={1.6} />
                <span>{BRAND_INFO.hours}</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-brand text-[10.5px] font-medium tracking-[0.26em] text-[#D4AA58] uppercase">
              Connect
            </h3>
            <div className="mt-5 space-y-3.5 font-sans text-sm text-[#C4B3AE]">
              <a
                href={BRAND_INFO.phoneHref}
                className="flex items-center gap-3 transition-colors hover:text-[#E7D2AE]"
              >
                <Phone className="h-4 w-4 text-[#C9A46B]" strokeWidth={1.6} />
                <span>{BRAND_INFO.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="flex items-center gap-3 transition-colors hover:text-[#E7D2AE]"
              >
                <Mail className="h-4 w-4 text-[#C9A46B]" strokeWidth={1.6} />
                <span>{BRAND_INFO.email}</span>
              </a>
              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition-colors hover:text-[#E7D2AE]"
              >
                <Instagram
                  className="h-4 w-4 text-[#C9A46B]"
                  strokeWidth={1.6}
                />
                <span>{BRAND_INFO.instagramHandle}</span>
              </a>
            </div>

            <a
              href={buildGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sheen mt-7 inline-flex items-center gap-2.5 border border-[#C9A46B]/60 px-5 py-3 font-brand text-[10px] font-medium tracking-[0.24em] text-[#F5EFE8] uppercase transition-colors hover:border-[#C9A46B] hover:bg-[#C9A46B] hover:text-[#120609]"
            >
              <MessageCircle className="relative z-10 h-4 w-4" strokeWidth={1.8} />
              <span className="relative z-10">Book on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Quiet Legal Row */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-[#F5EFE8]/12 pt-8 font-sans text-xs font-medium tracking-[0.14em] text-[#A18D88] uppercase sm:flex-row">
          <p>
            © {year} {BRAND_INFO.name}. All rights reserved.
          </p>
          <p>Founder: {BRAND_INFO.founderName}</p>
        </div>
      </div>
    </footer>
  );
}
