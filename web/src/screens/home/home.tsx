import { useEffect, useRef, useState } from 'react';
import { useIntl } from 'react-intl';
import { SkipLink } from '@components/skip-link';
import { CookieBanner } from '@screens/components/cookie-banner';
import { CookieSettings } from '@screens/components/cookie-settings';
import { SiteFooter } from '@screens/components/site-footer';
import { CONTENT, findPalmeritas, getBreadCategories, type Producto } from '@/content';
import { useConsent } from '@hooks/use-consent';
import { useNow } from '@hooks/use-now';
import { getZonedNow } from '@hooks/use-store-status';
import { About } from '@screens/home/components/about';
import { Bread } from '@screens/home/components/bread';
import { Hero } from '@screens/home/components/hero';
import { InstagramStrip } from '@screens/home/components/instagram-strip';
import { Marquee } from '@screens/home/components/marquee';
import { MobileDock } from '@screens/home/components/mobile-dock';
import { MobileMenu } from '@screens/home/components/mobile-menu';
import { NoticeBar } from '@screens/home/components/notice-bar';
import { Palmeritas } from '@screens/home/components/palmeritas';
import { ProductSheet } from '@screens/home/components/product-sheet';
import { Reviews } from '@screens/home/components/reviews';
import { Roscon } from '@screens/home/components/roscon';
import { SiteHeader } from '@screens/home/components/site-header';
import { Visit } from '@screens/home/components/visit';
import { useActiveSection } from '@screens/home/hooks/use-active-section';
import { useSectionHash } from '@screens/home/hooks/use-section-hash';
import styles from './home.module.css';
import { HOME_MESSAGES, MAIN_CONTENT_ID } from './home.const';
import { isNoticeActive, scrollToLocationHash } from './home.helper';

export const Home = () => {
  const { formatMessage } = useIntl();
  const now = useNow();
  const { activeId, scrolled } = useActiveSection();
  const topRef = useRef<HTMLDivElement>(null);
  const [noticeClosed, setNoticeClosed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [product, setProduct] = useState<Producto | null>(null);
  const { decided, settingsOpen } = useConsent();
  const bannerVisible = !decided && !settingsOpen;
  const { portada, aviso, roscones, catalogo, horario } = CONTENT;
  const palmeritas = findPalmeritas(catalogo);

  useEffect(() => {
    scrollToLocationHash(document, window.location.hash);
  }, []);
  useSectionHash(activeId);

  const showNotice = isNoticeActive(aviso, getZonedNow(now, horario.zonaHoraria).isoDate) && !noticeClosed;

  // Al cerrar el aviso, el foco sigue por lo siguiente: la cabecera.
  const closeNotice = () => {
    setNoticeClosed(true);
    topRef.current?.querySelector<HTMLElement>('header a')?.focus();
  };

  return (
    <div className={[styles.home, showNotice && styles.withNotice, bannerVisible && styles.withBanner].filter(Boolean).join(' ')}>
      <SkipLink targetId={MAIN_CONTENT_ID} label={formatMessage({ id: HOME_MESSAGES.skipToContent })} />
      <CookieBanner />
      <div ref={topRef} className={styles.top}>
        {showNotice && aviso && <NoticeBar text={aviso.texto} onClose={closeNotice} />}
        <SiteHeader activeId={activeId} scrolled={scrolled} />
      </div>
      <main id={MAIN_CONTENT_ID} tabIndex={-1} className={styles.main}>
        <div className={styles.cover}>
          <Hero onOpenProduct={setProduct} />
          <Marquee phrases={portada.frases} />
        </div>
        {roscones.visible && <Roscon roscones={roscones} />}
        {palmeritas && <Palmeritas category={palmeritas} onOpenProduct={setProduct} />}
        <Bread categories={getBreadCategories(catalogo)} onOpenProduct={setProduct} />
        <About />
        <Reviews />
        <InstagramStrip />
        <Visit />
      </main>
      <SiteFooter />
      {!bannerVisible && <MobileDock activeId={activeId} menuOpen={menuOpen} onOpenMenu={() => setMenuOpen(true)} />}
      <MobileMenu open={menuOpen} activeId={activeId} onClose={() => setMenuOpen(false)} />
      <ProductSheet product={product} onClose={() => setProduct(null)} />
      <CookieSettings />
    </div>
  );
};
