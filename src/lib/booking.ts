export const STUDIO_WHATSAPP_NUMBER = '919100120146';
export const STUDIO_WHATSAPP_DISPLAY = '+91 91001 20146';
export const STUDIO_WHATSAPP_BASE_URL = `https://wa.me/${STUDIO_WHATSAPP_NUMBER}`;

export type ServiceGender = 'women' | 'men';

export interface ServiceItem {
  id: string;
  name: string;
  gender: ServiceGender;
  category: string;
  description: string;
  image: string;
  objectPosition?: string;
  confirmed: boolean;
  highlight?: boolean;
}

export interface BookingFormValues {
  name: string;
  mobile: string;
  gender: ServiceGender;
  category: string;
  service: string;
  date: string;
  time: string;
  notes: string;
}

export interface BookingValidationErrors {
  name?: string;
  mobile?: string;
  gender?: string;
  category?: string;
  service?: string;
  date?: string;
  time?: string;
}

export function getCategoriesForGender(
  services: ServiceItem[],
  gender: ServiceGender
): string[] {
  const seen = new Set<string>();
  const categories: string[] = [];
  for (const item of services) {
    if (item.gender === gender && !seen.has(item.category)) {
      seen.add(item.category);
      categories.push(item.category);
    }
  }
  return categories;
}

export function getConfirmedServicesForSelection(
  services: ServiceItem[],
  gender: ServiceGender,
  category: string
): ServiceItem[] {
  return services.filter(
    (item) =>
      item.gender === gender &&
      item.category === category &&
      item.confirmed
  );
}

export function normalizeIndianMobile(raw: string): string {
  return raw.replace(/[\s\-()+]/g, '');
}

export function isValidIndianMobile(raw: string): boolean {
  const cleaned = normalizeIndianMobile(raw);
  if (/^[6-9]\d{9}$/.test(cleaned)) {
    return true;
  }
  if (/^91[6-9]\d{9}$/.test(cleaned)) {
    return true;
  }
  return false;
}

export function validateBookingForm(
  values: BookingFormValues,
  services: ServiceItem[]
): BookingValidationErrors {
  const errors: BookingValidationErrors = {};

  const trimmedName = values.name.trim();
  if (trimmedName.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  if (!values.mobile.trim()) {
    errors.mobile = 'Please enter your mobile number.';
  } else if (!isValidIndianMobile(values.mobile)) {
    errors.mobile = 'Enter a valid 10-digit Indian mobile number.';
  }

  if (!values.gender) {
    errors.gender = 'Please choose Women or Men.';
  }

  const validCategories = getCategoriesForGender(services, values.gender);
  if (!values.category || !validCategories.includes(values.category)) {
    errors.category = 'Please choose a service category.';
  }

  const matchedService = services.find(
    (s) =>
      s.gender === values.gender &&
      s.category === values.category &&
      s.name === values.service
  );

  if (!values.service) {
    errors.service = 'Please select a specific service.';
  } else if (!matchedService || !matchedService.confirmed) {
    errors.service =
      'This treatment is pending studio confirmation. Please select an available service.';
  }

  if (!values.date) {
    errors.date = 'Please choose your preferred appointment date.';
  }

  if (!values.time) {
    errors.time = 'Please select a preferred time slot.';
  }

  return errors;
}

export function formatDisplayDate(isoDate: string): string {
  if (!isoDate) return '';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const year = Number(parts[0]);
  const month = Number(parts[1]);
  const day = Number(parts[2]);
  if (!year || !month || !day) return isoDate;
  const dateObj = new Date(Date.UTC(year, month - 1, day));
  return dateObj.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function buildWhatsAppMessage(values: BookingFormValues): string {
  const genderLabel = values.gender === 'women' ? "Women's Services" : "Men's Services";
  const formattedDate = formatDisplayDate(values.date);
  const lines = [
    'Hello Madhuram Studio,',
    'I would like to request an appointment slot:',
    '',
    `Name: ${values.name.trim()}`,
    `Mobile: ${values.mobile.trim()}`,
    `Section: ${genderLabel}`,
    `Category: ${values.category}`,
    `Service: ${values.service}`,
    `Preferred Date: ${formattedDate}`,
    `Preferred Time: ${values.time}`,
  ];

  const notes = values.notes.trim();
  if (notes) {
    lines.push(`Additional Requirements: ${notes}`);
  }

  lines.push('');
  lines.push('Please confirm availability at your convenience.');

  return lines.join('\n');
}

export function buildWhatsAppBookingUrl(values: BookingFormValues): string {
  const message = buildWhatsAppMessage(values);
  return `${STUDIO_WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralWhatsAppUrl(serviceName?: string): string {
  const text = serviceName
    ? `Hello Madhuram Studio, I would like to enquire about booking ${serviceName}. Please share available slots.`
    : 'Hello Madhuram Studio, I would like to request an appointment slot. Please share available timings.';
  return `${STUDIO_WHATSAPP_BASE_URL}?text=${encodeURIComponent(text)}`;
}
