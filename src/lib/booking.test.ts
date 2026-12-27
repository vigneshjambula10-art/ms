import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildGeneralWhatsAppUrl,
  buildWhatsAppBookingUrl,
  buildWhatsAppMessage,
  formatDisplayDate,
  getCategoriesForGender,
  getConfirmedServicesForSelection,
  isValidIndianMobile,
  validateBookingForm,
  type BookingFormValues,
  type ServiceItem,
} from './booking';

const MOCK_SERVICES: ServiceItem[] = [
  {
    id: 'w-bridal',
    name: 'Bridal Makeup',
    gender: 'women',
    category: 'Makeup',
    description: 'Signature bridal artistry.',
    image: '/test.jpg',
    confirmed: true,
  },
  {
    id: 'w-hair-spa',
    name: 'Hair Spa',
    gender: 'women',
    category: 'Hair',
    description: 'Restorative ritual.',
    image: '/test.jpg',
    confirmed: true,
  },
  {
    id: 'm-classic',
    name: 'Classic Haircut',
    gender: 'men',
    category: 'Hair',
    description: 'Precision scissor & clipper cut.',
    image: '/test.jpg',
    confirmed: true,
  },
  {
    id: 'm-hot-towel',
    name: 'Hot Towel Shave',
    gender: 'men',
    category: 'Beard',
    description: 'Pending confirmation.',
    image: '/test.jpg',
    confirmed: false,
  },
];

const VALID_VALUES: BookingFormValues = {
  name: 'Ananya Reddy',
  mobile: '9876543210',
  gender: 'women',
  category: 'Makeup',
  service: 'Bridal Makeup',
  date: '2026-12-30',
  time: '11:00 AM',
  notes: 'Reception look trial preferred',
};

test('validates Indian mobile numbers accurately', () => {
  assert.equal(isValidIndianMobile('9876543210'), true);
  assert.equal(isValidIndianMobile('+91 91001 20146'), true);
  assert.equal(isValidIndianMobile('919100120146'), true);
  assert.equal(isValidIndianMobile('12345'), false);
  assert.equal(isValidIndianMobile('5123456789'), false);
});

test('returns distinct categories for selected gender', () => {
  assert.deepEqual(getCategoriesForGender(MOCK_SERVICES, 'women'), [
    'Makeup',
    'Hair',
  ]);
  assert.deepEqual(getCategoriesForGender(MOCK_SERVICES, 'men'), [
    'Hair',
    'Beard',
  ]);
});

test('excludes unconfirmed men services from selectable confirmed list', () => {
  assert.equal(
    getConfirmedServicesForSelection(MOCK_SERVICES, 'men', 'Beard').length,
    0
  );
  assert.equal(
    getConfirmedServicesForSelection(MOCK_SERVICES, 'men', 'Hair').length,
    1
  );
});

test('validates empty and unconfirmed booking submissions', () => {
  const emptyErrors = validateBookingForm(
    {
      name: '',
      mobile: '',
      gender: 'women',
      category: '',
      service: '',
      date: '',
      time: '',
      notes: '',
    },
    MOCK_SERVICES
  );
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.mobile);
  assert.ok(emptyErrors.category);
  assert.ok(emptyErrors.service);
  assert.ok(emptyErrors.date);
  assert.ok(emptyErrors.time);

  const unconfirmedErrors = validateBookingForm(
    {
      ...VALID_VALUES,
      gender: 'men',
      category: 'Beard',
      service: 'Hot Towel Shave',
    },
    MOCK_SERVICES
  );
  assert.match(unconfirmedErrors.service ?? '', /pending studio confirmation/i);
});

test('passes valid booking form with zero errors', () => {
  assert.deepEqual(validateBookingForm(VALID_VALUES, MOCK_SERVICES), {});
});

test('formats and encodes WhatsApp message cleanly without claiming auto confirmation', () => {
  assert.equal(formatDisplayDate('2026-12-30'), '30 December 2026');
  const message = buildWhatsAppMessage(VALID_VALUES);
  assert.match(message, /Ananya Reddy/);
  assert.match(message, /Bridal Makeup/);
  assert.match(message, /30 December 2026/);
  assert.match(message, /Reception look trial preferred/);
  assert.match(message, /Please confirm availability/i);

  const url = buildWhatsAppBookingUrl(VALID_VALUES);
  assert.ok(url.startsWith('https://wa.me/919100120146?text='));
  assert.ok(url.includes(encodeURIComponent('Bridal Makeup')));

  const general = buildGeneralWhatsAppUrl('Hair Botox');
  assert.ok(general.startsWith('https://wa.me/919100120146?text='));
  assert.ok(general.includes(encodeURIComponent('Hair Botox')));
});
