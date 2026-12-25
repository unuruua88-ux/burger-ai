import { formatDate, formatMoney, translate } from './i18n';

test('англи хэл дээр орчуулж, монгол дээр хэвээр үлдээнэ', () => {
  expect(translate('mn', 'Сагс')).toBe('Сагс');
  expect(translate('en', 'Сагс')).toBe('Cart');
  expect(translate('en', '{status} болгох', { status: 'Ready' })).toBe('Mark as Ready');
  expect(translate('mn', 'Нийт захиалга: {count}', { count: 0 })).toBe('Нийт захиалга: 0');
  expect(translate('en', '')).toBe('');
});

test('үнийг хэлээр нь харуулна', () => {
  expect(formatMoney(12500, 'mn')).toBe('12,500₮');
  expect(formatMoney(12500, 'en')).toBe('$3.62');
});

test('огноог тогтмол хэлбэрээр харуулна', () => {
  expect(formatDate(new Date(2026, 0, 5, 9, 7))).toBe('2026.01.05 09:07');
});
