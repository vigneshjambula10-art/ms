import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildGeneralWhatsAppUrl } from '@/src/lib/booking';
import { BRAND_INFO } from '@/src/data/salonData';

export function FloatingWhatsApp() {
  const href = buildGeneralWhatsAppUrl();

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Request an appointment on WhatsApp at ${BRAND_INFO.phoneDisplay}`}
      className="btn-sheen group fixed right-4 bottom-4 z-40 flex h-12 w-12 items-center justify-center gap-2.5 border border-[#C9A46B]/60 bg-[#1D0A10]/94 text-[#F5EFE8] shadow-[0_16px_46px_rgba(0,0,0,0.62)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E7D2AE] hover:bg-[#2B1018] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A46B] sm:right-6 sm:bottom-6 sm:w-auto sm:px-5 md:right-7 md:bottom-7"
    >
      <MessageCircle
        className="relative z-10 h-4.5 w-4.5 shrink-0 text-[#C9A46B] transition-transform duration-300 group-hover:scale-110 sm:h-4 sm:w-4"
        strokeWidth={1.8}
      />
      <span className="relative z-10 hidden whitespace-nowrap font-brand text-[11px] font-semibold tracking-[0.2em] uppercase sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
