import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CONTENT, getBreadCategories } from '@/content';
import { renderWithProviders, t } from '@test/render-with-providers';
import { CATALOGO_DE_PRUEBA, EMPANADAS, PANES } from '@test/catalogo.fixture';
import { Bread } from './bread';

const original = CONTENT.catalogo;
const renderBread = (onOpenProduct = vi.fn()) =>
  renderWithProviders(<Bread categories={getBreadCategories(CATALOGO_DE_PRUEBA)} onOpenProduct={onOpenProduct} />);

describe('Bread', () => {
  beforeEach(() => {
    CONTENT.catalogo = CATALOGO_DE_PRUEBA;
  });

  afterEach(() => {
    CONTENT.catalogo = original;
  });

  it('cambia de categoría con las flechas del teclado, sin repetir las palmeritas', async () => {
    const user = userEvent.setup();
    renderBread();

    expect(screen.queryByRole('tab', { name: /Palmeritas/ })).not.toBeInTheDocument();
    const panes = screen.getByRole('tab', { name: `${PANES.nombre} ${PANES.productos.length}` });
    await user.click(panes);
    await user.keyboard('{ArrowRight}');

    const empanadas = screen.getByRole('tab', { selected: true });
    expect(empanadas).toHaveFocus();
    expect(empanadas).toHaveAccessibleName(`${EMPANADAS.nombre} ${EMPANADAS.productos.length}`);
    const panel = screen.getByRole('tabpanel', { name: new RegExp(EMPANADAS.nombre) });
    expect(within(panel).getAllByRole('listitem')).toHaveLength(EMPANADAS.productos.length);
  });

  it('busca sin tildes en todo el catálogo, también en las palmeritas, y abre la ficha', async () => {
    const user = userEvent.setup();
    const onOpenProduct = vi.fn();
    renderBread(onOpenProduct);

    const search = screen.getByRole('searchbox', { name: t('search.label') });
    await user.type(search, 'azucar');
    const panel = screen.getByRole('tabpanel', { name: t('catalog.resultsLabel') });
    expect(within(panel).getByText(t('catalog.results', { count: 1, query: 'azucar' }))).toBeInTheDocument();

    await user.click(within(panel).getByRole('button', { name: /^Palmerita de azúcar/ }));
    expect(onOpenProduct).toHaveBeenCalledWith(expect.objectContaining({ id: 'palmerita-de-azucar' }));

    await user.click(screen.getByRole('button', { name: t('search.clear') }));
    expect(search).toHaveFocus();
    expect(screen.getByRole('tab', { selected: true })).toHaveAccessibleName(/Panes/);
  });

  it('si no encuentra nada, lo dice y propone preguntar por WhatsApp', async () => {
    const user = userEvent.setup();
    renderBread();

    await user.type(screen.getByRole('searchbox'), 'sushi');

    expect(screen.getByText(t('search.noResults.title', { query: 'sushi' }))).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'WhatsApp' })).toHaveAttribute('href', CONTENT.contacto.whatsapp.enlace);
  });

  it('con el catálogo vacío enseña «Próximamente» en vez del buscador', () => {
    renderWithProviders(<Bread categories={[]} onOpenProduct={vi.fn()} />);

    expect(screen.getByRole('heading', { name: t('catalog.soon.title') })).toBeInTheDocument();
    expect(screen.queryByRole('searchbox')).not.toBeInTheDocument();
  });
});
