import { Accordion, AText } from '@alf/uikit';
import { InputField } from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

export const PromoCode = () => {
  const { t } = useI18n();
  return (
    <Accordion
      title={
        <AText
          breed="R"
          size="m"
          color="txt_color_7"
          data-role="register-accordion-tittle"
        >
          {t('web.registration.promocode')}
        </AText>
      }
      classNames={{
        bodyClassName: styles.accordionBody,
        headerClassName: styles.accordion
      }}
      withArrows={true}
      arrowUpName="icons/general/nav/arrow-up"
      arrowDownName="icons/general/nav/arrow-down"
      arrowsColor="txt_color_7"
      arrowsSize="xs"
      icon={<Icon size="s" name="icons/nav_menu/transactions" />}
    >
      <InputField
        name="promo"
        placeholder="web.registration.promocode.placeholder"
        data-role="register-promo-input"
        size="s"
      />
    </Accordion>
  );
};
