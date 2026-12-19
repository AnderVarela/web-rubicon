import { screen } from '@testing-library/react';
import { renderWithProviders, t } from '@test/render-with-providers';
import { CONTENT } from '@/content';
import { TeamCard } from './team-card';

const [persona] = CONTENT.equipo;

describe('TeamCard', () => {
  it('presenta a la persona con su puesto y lo que hace', () => {
    renderWithProviders(
      <ul>
        <TeamCard person={persona} />
      </ul>,
    );

    expect(screen.getByRole('heading', { level: 3, name: persona.nombre })).toBeInTheDocument();
    expect(screen.getByText(persona.puesto)).toBeInTheDocument();
    expect(screen.getByText(persona.descripcion)).toBeInTheDocument();
  });

  it('muestra su inicial y lo anuncia cuando todavía no hay foto', () => {
    renderWithProviders(
      <ul>
        <TeamCard person={{ ...persona, foto: null }} />
      </ul>,
    );

    expect(screen.getByRole('img', { name: t('about.noPhoto', { name: persona.nombre }) })).toHaveTextContent(persona.nombre.charAt(0));
  });
});
