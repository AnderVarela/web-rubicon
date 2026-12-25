import { useRef, useState } from 'react';
import { useIntl } from 'react-intl';
import { Button, ButtonJustify, ButtonVariant, IconPosition } from '@components/button';
import { Dialog, DialogPlacement } from '@components/dialog';
import { Icon, IconName, IconSize, IconTone } from '@components/icon';
import { IconButton } from '@components/icon-button';
import { Photo, PhotoTone } from '@components/photo';
import { Tag, TagTone } from '@components/tag';
import { Text, TypographyKinds, TypographyTone, TypographyVariant, TypographyWeight } from '@components/text';
import { CONTENT, resolvePhoto, type Producto } from '@/content';
import { MEDIA_DESKTOP, useMediaQuery } from '@hooks/use-media-query';
import { AllergenList } from '@screens/home/components/allergen-list';
import { ProductPrice } from '@screens/home/components/product-price';
import styles from './product-sheet.module.css';
import { PRODUCT_SHEET_ALLERGENS_ID, PRODUCT_SHEET_MESSAGES, PRODUCT_SHEET_PHOTO_SIZES, PRODUCT_SHEET_TITLE_ID } from './product-sheet.const';
import { buildWhatsappLink, findCategory, getSheetPhotoRatio, parseIngredients } from './product-sheet.helper';

export interface ProductSheetProps {
  product: Producto | null;
  onClose: () => void;
}

// Ficha del producto: panel lateral en escritorio y hoja inferior en móvil.
export const ProductSheet = ({ product, onClose }: ProductSheetProps) => {
  const { formatMessage } = useIntl();
  const desktop = useMediaQuery(MEDIA_DESKTOP);
  const closeRef = useRef<HTMLButtonElement & HTMLAnchorElement>(null);
  // Se conserva el último producto para que el panel no se vacíe mientras sale.
  const [shown, setShown] = useState(product);
  if (product && product !== shown) setShown(product);

  const photo = shown && resolvePhoto(shown.fotoFicha ?? shown.foto);
  const category = shown ? findCategory(CONTENT.catalogo, shown) : undefined;
  const description = shown?.descripcionLarga ?? shown?.descripcion;
  const pending = shown?.ingredientes === null || shown?.alergenos === null;

  return (
    <Dialog
      open={Boolean(product)}
      onClose={onClose}
      labelledBy={PRODUCT_SHEET_TITLE_ID}
      placement={desktop ? DialogPlacement.SIDE : DialogPlacement.BOTTOM}
      swipeToClose
      initialFocusRef={closeRef}
    >
      {shown && (
        <>
          <div className={styles.bar}>
            <Text kind={TypographyKinds.SPAN} variant={TypographyVariant.BODY_S} tone={TypographyTone.ACCENT} weight={TypographyWeight.SEMIBOLD}>
              {category?.nombre}
            </Text>
            <IconButton ref={closeRef} icon={IconName.CLOSE} label={formatMessage({ id: PRODUCT_SHEET_MESSAGES.close })} onClick={onClose} />
          </div>
          <div className={styles.photoWrap}>
            <Photo
              src={photo?.src ?? null}
              sources={photo?.sources}
              preview={photo?.preview}
              sizes={PRODUCT_SHEET_PHOTO_SIZES}
              alt={photo ? shown.nombreCompleto : ''}
              ratio={getSheetPhotoRatio(Boolean(photo), category?.id)}
              tone={photo ? PhotoTone.DARK : PhotoTone.SAND}
              eager
              className={styles.photo}
            >
              {shown.etiqueta && <Tag label={shown.etiqueta} tone={TagTone.BASE} className={styles.tag} />}
            </Photo>
          </div>
          <div className={styles.body}>
            <div className={styles.intro}>
              <Text kind={TypographyKinds.H2} variant={TypographyVariant.TITLE_L} id={PRODUCT_SHEET_TITLE_ID}>
                {shown.nombreCompleto}
              </Text>
              <ProductPrice product={shown} />
              {description && <Text>{description}</Text>}
              {shown.precio !== null && (
                <Text variant={TypographyVariant.CAPTION} tone={TypographyTone.SECONDARY}>
                  {formatMessage({ id: PRODUCT_SHEET_MESSAGES.priceNote })}
                </Text>
              )}
            </div>
            {shown.ingredientes !== null && (
              <div className={styles.block}>
                <Text kind={TypographyKinds.H3} variant={TypographyVariant.TITLE_XS}>
                  {formatMessage({ id: PRODUCT_SHEET_MESSAGES.ingredients })}
                </Text>
                <Text>
                  {parseIngredients(shown.ingredientes).map((chunk, index) =>
                    chunk.bold ? (
                      <Text key={index} kind={TypographyKinds.STRONG} weight={TypographyWeight.BOLD}>
                        {chunk.text}
                      </Text>
                    ) : (
                      chunk.text
                    ),
                  )}
                </Text>
              </div>
            )}
            {shown.alergenos !== null && (
              <div className={styles.block}>
                <Text kind={TypographyKinds.H3} variant={TypographyVariant.TITLE_XS} id={PRODUCT_SHEET_ALLERGENS_ID}>
                  {formatMessage({ id: PRODUCT_SHEET_MESSAGES.allergens })}
                </Text>
                <AllergenList allergens={shown.alergenos} labelledBy={PRODUCT_SHEET_ALLERGENS_ID} />
              </div>
            )}
            {pending && (
              <div className={styles.block}>
                <Text kind={TypographyKinds.H3} variant={TypographyVariant.TITLE_XS}>
                  {formatMessage({ id: PRODUCT_SHEET_MESSAGES.pendingTitle })}
                </Text>
                <Text>{formatMessage({ id: PRODUCT_SHEET_MESSAGES.pendingText })}</Text>
              </div>
            )}
            <div className={styles.traces}>
              <Icon name={IconName.INFO} tone={IconTone.INVERSE_ACCENT} />
              <Text variant={TypographyVariant.BODY_S} tone={TypographyTone.INVERSE}>
                {formatMessage({ id: PRODUCT_SHEET_MESSAGES.traces })}
              </Text>
            </div>
            <Button
              href={buildWhatsappLink(
                CONTENT.contacto.whatsapp.enlace,
                formatMessage({ id: PRODUCT_SHEET_MESSAGES.whatsappMessage }, { product: shown.nombreCompleto }),
              )}
              external
              variant={ButtonVariant.SECONDARY}
              justify={ButtonJustify.START}
              icon={IconName.WHATSAPP}
              iconPosition={IconPosition.START}
              iconSize={IconSize.L}
              className={styles.whatsapp}
            >
              <span className={styles.whatsappText}>
                <span>{formatMessage({ id: PRODUCT_SHEET_MESSAGES.whatsappTitle })}</span>{' '}
                <span className={styles.whatsappNote}>{formatMessage({ id: PRODUCT_SHEET_MESSAGES.whatsappNote })}</span>
              </span>
            </Button>
          </div>
        </>
      )}
    </Dialog>
  );
};
