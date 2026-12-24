import type { ReactNode } from 'react';
import { useIntl } from 'react-intl';
import { getExternalLinkProps } from '@components/button';
import { Text, TypographyKinds, TypographyTone, TypographyVariant } from '@components/text';
import { CONTENT, formatPhone, getWhatsappPhone } from '@/content';
import { formatWeekSentences } from '@screens/components/opening-hours';
import { FaqItem } from '@screens/home/components/faq-item';
import styles from './faq.module.css';
import { FAQ_ITEMS, FAQ_MESSAGES } from './faq.const';

// Preguntas frecuentes, con los datos que citan sacados de web.json.
export const Faq = () => {
  const { formatMessage } = useIntl();
  const { contacto, horario } = CONTENT;
  const values = {
    hours: formatWeekSentences(horario.semana, formatMessage),
    phone: formatPhone(contacto.telefono.texto),
    whatsapp: getWhatsappPhone(contacto.whatsapp.enlace),
    address: contacto.direccion,
    town: contacto.localidad,
    traces: formatMessage({ id: 'product.traces' }),
  };
  const links = {
    wa: (chunks: ReactNode[]) => (
      <a href={contacto.whatsapp.enlace} {...getExternalLinkProps(true)}>
        {chunks}
      </a>
    ),
    tel: (chunks: ReactNode[]) => (
      <a href={contacto.telefono.enlace} className={styles.phone}>
        {chunks}
      </a>
    ),
  };

  return (
    <div className={styles.faq}>
      <div>
        <Text kind={TypographyKinds.H3} variant={TypographyVariant.DISPLAY} className={styles.title}>
          {formatMessage({ id: FAQ_MESSAGES.title })}
        </Text>
        <Text tone={TypographyTone.SECONDARY} className={styles.help}>
          {formatMessage({ id: FAQ_MESSAGES.help }, { phone: values.phone, ...links })}
        </Text>
      </div>
      <div className={styles.list}>
        {FAQ_ITEMS.map(({ id, question, answer }) => (
          <FaqItem key={id} question={formatMessage({ id: question })}>
            {formatMessage({ id: answer }, values)}
          </FaqItem>
        ))}
      </div>
    </div>
  );
};
