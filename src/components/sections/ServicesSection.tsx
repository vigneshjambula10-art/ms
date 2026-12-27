import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock } from 'lucide-react';
import {
  POPULAR_SERVICES,
  SERVICES_CATALOGUE,
} from '@/src/data/salonData';
import {
  getCategoriesForGender,
  type ServiceGender,
  type ServiceItem,
} from '@/src/lib/booking';
import { SectionHeading } from '@/src/components/ui/section-heading';
import { PopularServiceCard } from '@/src/components/ui/popular-service-card';
import { cn } from '@/src/lib/utils';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

/**
 * Classic Dark Burgundy Services Showcase:
 * 1. ONLY the 6 Popular Signature Services carry imagery—presented in an
 *    asymmetric 2-column dark-to-illuminated spotlight gallery.
 * 2. Complete Women's & Men's Service Menu below contains ZERO images: pure
 *    bold sans-serif hairline typography with smooth hover transitions.
 */
export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [gender, setGender] = useState<ServiceGender>('women');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = useMemo(
    () => getCategoriesForGender(SERVICES_CATALOGUE, gender),
    [gender]
  );

  const visibleServices = useMemo(() => {
    return SERVICES_CATALOGUE.filter((item) => {
      if (item.gender !== gender) return false;
      if (selectedCategory !== 'All' && item.category !== selectedCategory) {
        return false;
      }
      return true;
    });
  }, [gender, selectedCategory]);

  const unconfirmedCount = useMemo(
    () => visibleServices.filter((s) => !s.confirmed).length,
    [visibleServices]
  );

  const handleGenderChange = (nextGender: ServiceGender) => {
    setGender(nextGender);
    setSelectedCategory('All');
  };

  const handlePopularClick = (popularId: string) => {
    const match = SERVICES_CATALOGUE.find((item) => item.id === popularId);
    if (match) onSelectService(match);
  };

  return (
    <section
      id="services"
      className="surface-grain relative border-t border-[#C9A46B]/18 bg-[#120609] py-24 md:py-32 lg:py-36"
    >
      <div className="relative z-10 mx-auto max-w-[1200px] px-6 md:px-10 lg:px-12">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            title="Popular services."
            script="What we do best"
            description="Only our six most-requested signature rituals carry imagery below. Hover any dark frame to illuminate the craft."
          />
          <a
            href="#service-catalogue"
            className="group relative shrink-0 self-start whitespace-nowrap pb-1.5 font-brand text-[10px] font-medium tracking-[0.26em] text-[#D4AA58] uppercase transition-colors hover:text-[#F5EFE8] md:self-end"
          >
            <span>View Complete Menu</span>
            <span
              aria-hidden="true"
              className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-[#C9A46B]/65 transition-colors group-hover:bg-[#F5EFE8]"
            />
          </a>
        </div>

        {/* 6 Popular Services — Staggered 2-column Dark Burgundy Hover Gallery */}
        <div
          className="mt-20 grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2 lg:gap-x-14 lg:gap-y-16"
          data-testid="popular-services-list"
        >
          {POPULAR_SERVICES.map((item, idx) => (
            <PopularServiceCard
              key={item.id}
              item={item}
              index={idx}
              onSelect={handlePopularClick}
            />
          ))}
        </div>

        {/* Complete Text-Only Service Menu (ZERO images — pure bold sans-serif typography) */}
        <div
          id="service-catalogue"
          className="mt-28 scroll-mt-24 border-t border-[#C9A46B]/26 pt-20 md:mt-36 md:pt-24"
        >
          <div className="flex flex-col justify-between gap-8 border-b border-[#F5EFE8]/12 pb-8 lg:flex-row lg:items-end">
            <div className="flex flex-col gap-5">
              <div>
                <p className="font-serif text-lg italic tracking-[0.04em] text-[#D4AA58]">
                  Complete Studio Menu
                </p>
                <h3 className="mt-1 font-display text-4xl font-normal tracking-[-0.005em] text-[#F6F2ED] sm:text-5xl">
                  All Services
                </h3>
              </div>

              <div
                role="tablist"
                aria-label="Service section"
                className="inline-flex w-fit border border-[#C9A46B]/32 bg-[#1D0A10] p-1"
              >
                {(
                  [
                    { id: 'women', label: "Women's Services" },
                    { id: 'men', label: "Men's Services" },
                  ] as const
                ).map((tab) => {
                  const active = gender === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleGenderChange(tab.id)}
                      className={cn(
                        'shrink-0 whitespace-nowrap px-6 py-2.5 font-brand text-[10px] font-medium tracking-[0.22em] uppercase transition-all duration-250 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A46B]',
                        active
                          ? 'bg-[#C9A46B] text-[#120609]'
                          : 'text-[#C4B3AE] hover:text-[#F5EFE8]'
                      )}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div
                role="tablist"
                aria-label="Service categories"
                className="flex flex-wrap items-center gap-x-6 gap-y-2"
              >
                {['All', ...categories].map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCategory(cat)}
                      className={cn(
                        'relative shrink-0 whitespace-nowrap pb-2 font-sans text-[11px] font-normal tracking-[0.22em] uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A46B]',
                        active
                          ? 'text-[#E7D2AE]'
                          : 'text-[#A18D88] hover:text-[#F5EFE8]'
                      )}
                    >
                      {cat}
                      {active && (
                        <motion.span
                          layoutId="service-category-underline"
                          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-[#C9A46B]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="text-left lg:text-right">
              <p className="font-sans text-[11px] font-semibold tracking-[0.2em] text-[#A18D88] uppercase tabular-nums">
                Showing {visibleServices.length}{' '}
                {visibleServices.length === 1 ? 'Treatment' : 'Treatments'}
              </p>
              {gender === 'men' && unconfirmedCount > 0 && (
                <p className="mt-1.5 max-w-xs font-sans text-xs leading-relaxed text-[#C9A46B]/90 lg:ml-auto">
                  Unconfirmed men&apos;s treatments are paused until approved by
                  the studio. Available services can be requested directly.
                </p>
              )}
            </div>
          </div>

          {/* Pure Typographic Hairline Menu Grid — Zero Images */}
          <div
            className="mt-6 grid grid-cols-1 gap-x-14 md:grid-cols-2"
            data-testid="service-grid"
          >
            {visibleServices.map((service) => (
              <article
                key={service.id}
                className={cn(
                  'group relative flex flex-col justify-between gap-4 border-b py-6 transition-all duration-300 sm:flex-row sm:items-start',
                  service.confirmed
                    ? 'border-[#F5EFE8]/12 hover:bg-[#1D0A10]/70 hover:px-4 hover:-mx-4'
                    : 'border-[#F5EFE8]/8 opacity-55'
                )}
              >
                {service.confirmed && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-0 bottom-0 left-0 h-[1.5px] origin-left scale-x-0 bg-[#C9A46B] transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                  />
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2.5 font-sans text-[10px] font-semibold tracking-[0.2em] uppercase">
                    <span className="text-[#C9A46B]">{service.category}</span>
                    <span aria-hidden="true" className="text-[#F5EFE8]/25">
                      ·
                    </span>
                    <span className="text-[#A18D88]">
                      {service.confirmed
                        ? service.highlight
                          ? 'Popular'
                          : 'Available'
                        : 'Pending Approval'}
                    </span>
                  </div>
                  <h4 className="mt-1.5 font-display text-2xl font-medium tracking-[0.005em] text-[#F6F2ED] transition-colors group-hover:text-[#ECC878]">
                    {service.name}
                  </h4>
                  <p className="mt-1 font-sans text-sm font-light leading-relaxed text-[#C8B8B3]/92">
                    {service.description}
                  </p>
                </div>

                <div className="shrink-0 sm:pt-5">
                  {service.confirmed ? (
                    <button
                      type="button"
                      onClick={() => onSelectService(service)}
                      aria-label={`Book ${service.name}`}
                      className="inline-flex min-h-9 items-center gap-1.5 whitespace-nowrap border-b border-transparent pb-0.5 font-brand text-[10px] font-medium tracking-[0.24em] text-[#D4AA58] uppercase transition-all hover:translate-x-0.5 hover:border-[#E7D2AE] hover:text-[#F5EFE8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A46B]"
                    >
                      <span>Book</span>
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled
                      aria-label={`${service.name} is pending studio confirmation`}
                      className="inline-flex cursor-not-allowed items-center gap-1.5 whitespace-nowrap font-sans text-[10px] font-semibold tracking-[0.16em] text-[#A18D88] uppercase"
                    >
                      <Clock className="h-3 w-3 shrink-0" strokeWidth={1.6} />
                      <span>Unavailable</span>
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
