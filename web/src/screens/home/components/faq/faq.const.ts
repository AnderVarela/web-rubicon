export const FAQ_MESSAGES = {
  title: 'faq.title',
  help: 'faq.help',
} as const;

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

// Los textos van en i18n; el horario, los teléfonos y la dirección que citan salen de web.json.
export const FAQ_ITEMS: FaqEntry[] = [
  { id: 'horario', question: 'faq.hours.question', answer: 'faq.hours.answer' },
  { id: 'reservas', question: 'faq.reserve.question', answer: 'faq.reserve.answer' },
  { id: 'whatsapp', question: 'faq.whatsapp.question', answer: 'faq.whatsapp.answer' },
  { id: 'alergenos', question: 'faq.allergens.question', answer: 'faq.allergens.answer' },
  { id: 'donde', question: 'faq.where.question', answer: 'faq.where.answer' },
];
