import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CONTENT, formatPhone, getWhatsappPhone } from '@/content';
import { renderWithProviders, t } from '@test/render-with-providers';
import { Faq } from './faq';

describe('Faq', () => {
  it('despliega la respuesta al pulsar la pregunta', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Faq />);

    const question = screen.getByText(t('faq.reserve.question'));
    expect(question.closest('details')).not.toHaveAttribute('open');
    await user.click(question);

    expect(question.closest('details')).toHaveAttribute('open');
  });

  it('responde con el horario, los teléfonos y la dirección de web.json', () => {
    renderWithProviders(<Faq />);
    const { contacto } = CONTENT;

    expect(screen.getByText(/Domingo y lunes, cerrado\./)).toBeInTheDocument();
    expect(screen.getByText(t('faq.whatsapp.answer', { whatsapp: getWhatsappPhone(contacto.whatsapp.enlace) }))).toBeInTheDocument();
    expect(screen.getByText(t('faq.where.answer', { address: contacto.direccion, town: contacto.localidad }))).toBeInTheDocument();
    expect(screen.getByRole('link', { name: formatPhone(contacto.telefono.texto) })).toHaveAttribute('href', contacto.telefono.enlace);
  });
});
