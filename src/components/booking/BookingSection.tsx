import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  BRAND_INFO,
  PREFERRED_TIME_SLOTS,
  SERVICES_CATALOGUE,
} from '@/src/data/salonData';
import {
  buildWhatsAppBookingUrl,
  buildWhatsAppMessage,
  getCategoriesForGender,
  getConfirmedServicesForSelection,
  validateBookingForm,
  type BookingFormValues,
  type BookingValidationErrors,
  type ServiceGender,
  type ServiceItem,
} from '@/src/lib/booking';
import { SectionHeading } from '@/src/components/ui/section-heading';
import { BotanicalAccent } from '@/src/components/ui/botanical-accent';
import { cn } from '@/src/lib/utils';

interface BookingSectionProps {
  preselectedService: ServiceItem | null;
}

function getTodayIso(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function BookingSection({ preselectedService }: BookingSectionProps) {
  const initialCategories = getCategoriesForGender(SERVICES_CATALOGUE, 'women');
  const initialCategory = initialCategories[0] ?? 'Hair';
  const initialServices = getConfirmedServicesForSelection(
    SERVICES_CATALOGUE,
    'women',
    initialCategory
  );

  const [values, setValues] = useState<BookingFormValues>({
    name: '',
    mobile: '',
    gender: 'women',
    category: initialCategory,
    service: initialServices[0]?.name ?? '',
    date: '',
    time: '',
    notes: '',
  });

  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedService && preselectedService.confirmed) {
      setValues((prev) => ({
        ...prev,
        gender: preselectedService.gender,
        category: preselectedService.category,
        service: preselectedService.name,
      }));
      setErrors((prev) => ({
        ...prev,
        gender: undefined,
        category: undefined,
        service: undefined,
      }));
      setPreparedUrl(null);
      setPreparedMessage(null);
    }
  }, [preselectedService]);

  const availableCategories = useMemo(
    () => getCategoriesForGender(SERVICES_CATALOGUE, values.gender),
    [values.gender]
  );

  const servicesInSelectedCategory = useMemo(
    () =>
      SERVICES_CATALOGUE.filter(
        (item) =>
          item.gender === values.gender && item.category === values.category
      ),
    [values.gender, values.category]
  );

  const handleGenderSelect = (gender: ServiceGender) => {
    const nextCats = getCategoriesForGender(SERVICES_CATALOGUE, gender);
    const nextCat = nextCats[0] ?? '';
    const nextConfirmed = getConfirmedServicesForSelection(
      SERVICES_CATALOGUE,
      gender,
      nextCat
    );
    setValues((prev) => ({
      ...prev,
      gender,
      category: nextCat,
      service: nextConfirmed[0]?.name ?? '',
    }));
    setErrors({});
    setPreparedUrl(null);
    setPreparedMessage(null);
  };

  const handleCategoryChange = (category: string) => {
    const nextConfirmed = getConfirmedServicesForSelection(
      SERVICES_CATALOGUE,
      values.gender,
      category
    );
    setValues((prev) => ({
      ...prev,
      category,
      service: nextConfirmed[0]?.name ?? '',
    }));
    setErrors((prev) => ({ ...prev, category: undefined, service: undefined }));
    setPreparedUrl(null);
    setPreparedMessage(null);
  };

  const handleFieldChange = <K extends keyof BookingFormValues>(
    field: K,
    value: BookingFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    setPreparedUrl(null);
    setPreparedMessage(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateBookingForm(values, SERVICES_CATALOGUE);
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      setPreparedUrl(null);
      setPreparedMessage(null);
      return;
    }

    const message = buildWhatsAppMessage(values);
    const url = buildWhatsAppBookingUrl(values);
    setPreparedMessage(message);
    setPreparedUrl(url);

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.click();
  };

  const inputBaseClass =
    'w-full border border-[#C9A46B]/30 bg-[#120609]/82 px-4 py-3 font-sans text-sm text-[#F5EFE8] placeholder:text-[#A18D88] transition-colors focus:border-[#E7D2AE] focus:outline-none';

  return (
    <section
      id="booking"
      className="surface-grain relative overflow-hidden border-t border-[#C9A46B]/24 bg-gradient-to-b from-[#34131E] via-[#210C13] to-[#120609] py-24 md:py-32 lg:py-36"
    >
      {/* Signature flanking botanical engravings */}
      <BotanicalAccent
        variant="leaf"
        className="pointer-events-none absolute top-20 left-4 z-0 hidden w-56 rotate-12 opacity-60 lg:block xl:left-12 xl:w-64"
      />
      <BotanicalAccent
        variant="leaf"
        className="pointer-events-none absolute bottom-28 left-10 z-0 hidden w-44 -rotate-[48deg] opacity-52 lg:block xl:left-20"
      />
      <BotanicalAccent
        variant="stem"
        className="pointer-events-none absolute top-20 right-0 z-0 hidden w-[320px] opacity-72 lg:block xl:right-6 xl:w-[390px]"
      />

      <div className="relative z-10 mx-auto max-w-[1160px] px-6 md:px-10 lg:px-12">
        <SectionHeading
          title="Book your slot."
          script="Contact us"
          tone="gold"
          align="center"
          description="Select your preferred treatment and timing below. Your formatted appointment request will open directly in WhatsApp so our studio team can confirm availability."
        />

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-14 max-w-3xl border border-[#C9A46B]/36 bg-[#14070B]/80 p-6 backdrop-blur-md sm:p-10"
        >
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-name"
                  className="mb-2 block font-brand text-[10px] font-medium tracking-[0.22em] text-[#F5EFE8]/88 uppercase"
                >
                  Full Name <span className="text-[#C9A46B]">*</span>
                </label>
                <input
                  id="booking-name"
                  type="text"
                  value={values.name}
                  onChange={(e) => handleFieldChange('name', e.target.value)}
                  placeholder="Your full name"
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  className={cn(
                    inputBaseClass,
                    errors.name && 'border-rose-400/80'
                  )}
                />
                {errors.name && (
                  <p role="alert" className="mt-1.5 text-xs text-rose-300">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-mobile"
                  className="mb-2 block font-brand text-[10px] font-medium tracking-[0.22em] text-[#F5EFE8]/88 uppercase"
                >
                  Mobile Number <span className="text-[#C9A46B]">*</span>
                </label>
                <input
                  id="booking-mobile"
                  type="tel"
                  value={values.mobile}
                  onChange={(e) => handleFieldChange('mobile', e.target.value)}
                  placeholder="+91 98765 43210"
                  autoComplete="tel"
                  aria-invalid={Boolean(errors.mobile)}
                  className={cn(
                    inputBaseClass,
                    errors.mobile && 'border-rose-400/80'
                  )}
                />
                {errors.mobile && (
                  <p role="alert" className="mt-1.5 text-xs text-rose-300">
                    {errors.mobile}
                  </p>
                )}
              </div>
            </div>

            <div>
              <span className="mb-2 block font-brand text-[10px] font-medium tracking-[0.22em] text-[#F5EFE8]/88 uppercase">
                Gender / Suite <span className="text-[#C9A46B]">*</span>
              </span>
              <div className="grid grid-cols-2 gap-3">
                {(
                  [
                    { value: 'women', label: 'Women' },
                    { value: 'men', label: 'Men' },
                  ] as const
                ).map((opt) => {
                  const active = values.gender === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => handleGenderSelect(opt.value)}
                      aria-pressed={active}
                      className={cn(
                        'border py-3 font-brand text-[10px] font-medium tracking-[0.26em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A46B]',
                        active
                          ? 'border-[#C9A46B] bg-[#C9A46B] text-[#120609]'
                          : 'border-[#C9A46B]/34 bg-[#120609]/65 text-[#C4B3AE] hover:border-[#E7D2AE] hover:text-[#F5EFE8]'
                      )}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-category"
                  className="mb-2 block font-brand text-[10px] font-medium tracking-[0.22em] text-[#F5EFE8]/88 uppercase"
                >
                  Service Category <span className="text-[#C9A46B]">*</span>
                </label>
                <select
                  id="booking-category"
                  value={values.category}
                  onChange={(e) => handleCategoryChange(e.target.value)}
                  className={inputBaseClass}
                >
                  {availableCategories.map((cat) => (
                    <option key={cat} value={cat} className="bg-[#1D0A10]">
                      {cat}
                    </option>
                  ))}
                </select>
                {errors.category && (
                  <p role="alert" className="mt-1.5 text-xs text-rose-300">
                    {errors.category}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-service"
                  className="mb-2 block font-brand text-[10px] font-medium tracking-[0.22em] text-[#F5EFE8]/88 uppercase"
                >
                  Specific Service <span className="text-[#C9A46B]">*</span>
                </label>
                <select
                  id="booking-service"
                  value={values.service}
                  onChange={(e) => handleFieldChange('service', e.target.value)}
                  aria-invalid={Boolean(errors.service)}
                  className={cn(
                    inputBaseClass,
                    errors.service && 'border-rose-400/80'
                  )}
                >
                  <option value="" className="bg-[#1D0A10]">
                    Select a service
                  </option>
                  {servicesInSelectedCategory.map((item) => (
                    <option
                      key={item.id}
                      value={item.name}
                      disabled={!item.confirmed}
                      className="bg-[#1D0A10]"
                    >
                      {item.confirmed
                        ? item.name
                        : `${item.name} (Pending Confirmation)`}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <p role="alert" className="mt-1.5 text-xs text-rose-300">
                    {errors.service}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-date"
                  className="mb-2 block font-brand text-[10px] font-medium tracking-[0.22em] text-[#F5EFE8]/88 uppercase"
                >
                  Appointment Date <span className="text-[#C9A46B]">*</span>
                </label>
                <input
                  id="booking-date"
                  type="date"
                  min={getTodayIso()}
                  value={values.date}
                  onChange={(e) => handleFieldChange('date', e.target.value)}
                  aria-invalid={Boolean(errors.date)}
                  className={cn(
                    inputBaseClass,
                    '[color-scheme:dark]',
                    errors.date && 'border-rose-400/80'
                  )}
                />
                {errors.date && (
                  <p role="alert" className="mt-1.5 text-xs text-rose-300">
                    {errors.date}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-time"
                  className="mb-2 block font-brand text-[10px] font-medium tracking-[0.22em] text-[#F5EFE8]/88 uppercase"
                >
                  Preferred Time <span className="text-[#C9A46B]">*</span>
                </label>
                <select
                  id="booking-time"
                  value={values.time}
                  onChange={(e) => handleFieldChange('time', e.target.value)}
                  aria-invalid={Boolean(errors.time)}
                  className={cn(
                    inputBaseClass,
                    errors.time && 'border-rose-400/80'
                  )}
                >
                  <option value="" className="bg-[#1D0A10]">
                    Select preferred time
                  </option>
                  {PREFERRED_TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot} className="bg-[#1D0A10]">
                      {slot}
                    </option>
                  ))}
                </select>
                {errors.time && (
                  <p role="alert" className="mt-1.5 text-xs text-rose-300">
                    {errors.time}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="booking-notes"
                className="mb-2 block font-brand text-[10px] font-medium tracking-[0.22em] text-[#F5EFE8]/88 uppercase"
              >
                Additional Requirements
              </label>
              <textarea
                id="booking-notes"
                rows={3}
                value={values.notes}
                onChange={(e) => handleFieldChange('notes', e.target.value)}
                placeholder="Share bridal dates, saree draping details, sensitivities, or preferred notes..."
                className={cn(inputBaseClass, 'resize-none')}
              />
            </div>

            <button
              type="submit"
              className="btn-sheen flex w-full min-h-13 items-center justify-center gap-3 border border-[#C9A46B] bg-[#C9A46B] px-7 py-4 font-brand text-[10.5px] font-medium tracking-[0.26em] text-[#120609] uppercase transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F5EFE8] hover:border-[#F5EFE8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A46B]"
            >
              <MessageCircle className="relative z-10 h-4 w-4" strokeWidth={1.7} />
              <span className="relative z-10">Send Slot Request via WhatsApp</span>
            </button>

            <p className="text-center font-sans text-xs leading-relaxed text-[#A18D88]">
              Submitting prepares a WhatsApp request—appointments are confirmed
              directly by our studio team once availability is verified.
            </p>

            {preparedUrl && preparedMessage && (
              <div
                role="status"
                data-testid="booking-prepared"
                className="border border-[#C9A46B]/45 bg-[#1D0A10]/90 p-5"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A46B]"
                    strokeWidth={1.8}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-brand text-xs font-bold tracking-[0.18em] text-[#E7D2AE] uppercase">
                      WhatsApp Request Prepared
                    </p>
                    <p className="mt-1.5 font-sans text-sm leading-relaxed text-[#F5EFE8]/85">
                      Your slot request is ready. Our studio desk will confirm
                      availability directly on WhatsApp.
                    </p>
                    <pre className="mt-3 overflow-x-auto whitespace-pre-wrap border border-[#F5EFE8]/12 bg-[#120609]/85 p-3 font-sans text-xs leading-relaxed text-[#C4B3AE]">
                      {preparedMessage}
                    </pre>
                    <a
                      href={preparedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 border-b border-[#C9A46B] pb-1 font-brand text-[11px] font-bold tracking-[0.2em] text-[#C9A46B] uppercase transition-colors hover:border-[#F5EFE8] hover:text-[#F5EFE8]"
                    >
                      <span>Open in WhatsApp</span>
                      <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.7} />
                    </a>
                  </div>
                </div>
              </div>
            )}
          </form>
        </motion.div>

        {/* Quiet Studio Details Strip */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-x-9 gap-y-4 font-sans text-xs font-medium tracking-[0.12em] text-[#E3D7D2]/82">
          <a
            href={BRAND_INFO.phoneHref}
            className="flex items-center gap-2 transition-colors hover:text-[#E7D2AE]"
          >
            <Phone className="h-3.5 w-3.5 text-[#C9A46B]" strokeWidth={1.7} />
            <span>{BRAND_INFO.phoneDisplay}</span>
          </a>
          <span className="flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 text-[#C9A46B]" strokeWidth={1.7} />
            <span>{BRAND_INFO.hours}</span>
          </span>
          <a
            href={`mailto:${BRAND_INFO.email}`}
            className="flex items-center gap-2 transition-colors hover:text-[#E7D2AE]"
          >
            <Mail className="h-3.5 w-3.5 text-[#C9A46B]" strokeWidth={1.7} />
            <span>{BRAND_INFO.email}</span>
          </a>
          <span className="flex items-center gap-2 text-center">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C9A46B]" strokeWidth={1.7} />
            <span>2-7-380, Prashath Complex, Mukarampur</span>
          </span>
        </div>
      </div>
    </section>
  );
}
