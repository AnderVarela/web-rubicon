import { useIntl } from 'react-intl';
import { Icon, IconName } from '@components/icon';
import { Photo, PhotoRatio, PhotoTone, preloadPhoto } from '@components/photo';
import { Tag, TagTone } from '@components/tag';
import { Text, TypographyKinds, TypographyTone, TypographyVariant } from '@components/text';
import { resolvePhoto, type Producto } from '@/content';
import { PRODUCT_SHEET_PHOTO_SIZES } from '@screens/home/components/product-sheet/product-sheet.const';
import styles from './product-card.module.css';
import { PRODUCT_CARD_MESSAGES, PRODUCT_CARD_PHOTO_SIZES, ProductCardVariant } from './product-card.const';
import { getPlaceholderTone } from './product-card.helper';

export interface ProductCardProps {
  product: Producto;
  variant: ProductCardVariant;
  onOpen: (product: Producto) => void;
  // Nombre corto dentro de su categoría; completo en los resultados del buscador.
  name?: string;
  detail?: string;
  index?: number;
}

export const ProductCard = ({ product, variant, onOpen, name = product.nombre, detail, index = 0 }: ProductCardProps) => {
  const { formatMessage } = useIntl();
  const light = variant === ProductCardVariant.LIGHT;
  const photo = resolvePhoto(product.foto);
  // Al pasar el ratón, enfocar o tocar la tarjeta, la foto de la ficha ya va de camino.
  const preloadSheetPhoto = () => preloadPhoto(resolvePhoto(product.fotoFicha ?? product.foto), PRODUCT_SHEET_PHOTO_SIZES);

  // Texto visible de la tarjeta (WCAG 2.5.3) más una pista. Sin el alt de la foto: repetiría el nombre.
  const label = [product.etiqueta, name, detail, formatMessage({ id: PRODUCT_CARD_MESSAGES.detail })].filter(Boolean).join(' ');

  return (
    <button
      type="button"
      aria-label={label}
      className={[styles.productCard, styles[variant]].join(' ')}
      onClick={() => onOpen(product)}
      onPointerEnter={preloadSheetPhoto}
      onPointerDown={preloadSheetPhoto}
      onFocus={preloadSheetPhoto}
    >
      <Photo
        src={photo?.src ?? null}
        sources={photo?.sources}
        preview={photo?.preview}
        sizes={PRODUCT_CARD_PHOTO_SIZES[variant]}
        alt={photo ? formatMessage({ id: PRODUCT_CARD_MESSAGES.photoAlt }, { product: product.nombreCompleto }) : ''}
        ratio={light ? PhotoRatio.LANDSCAPE : PhotoRatio.PORTRAIT}
        tone={light ? getPlaceholderTone(index) : PhotoTone.DARK}
        className={styles.photo}
      >
        {product.etiqueta && <Tag label={product.etiqueta} tone={TagTone.BASE} className={styles.tag} />}
        {!light && (
          <span aria-hidden="true" className={styles.go}>
            <Icon name={IconName.ARROW_UP_RIGHT} />
          </span>
        )}
      </Photo>
      <span className={styles.body}>
        <span className={styles.name}>{name}</span>
        {detail && ' '}
        {detail && (
          <Text
            kind={TypographyKinds.SPAN}
            variant={TypographyVariant.BODY_S}
            tone={light ? TypographyTone.SECONDARY : TypographyTone.INVERSE_MUTED}
            className={styles.detail}
          >
            {detail}
          </Text>
        )}
      </span>
    </button>
  );
};
