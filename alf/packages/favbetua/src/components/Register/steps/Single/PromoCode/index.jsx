import { Accordion, AText } from '@alf/uikit';
import { InputField } from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

export const PromoCode = ({ analyticsCallback }) => {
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
      withArrows={true}
      arrowUpName="icons/general/nav/arrow-up"
      arrowDownName="icons/general/nav/arrow-down"
      arrowsColor="txt_color_7"
      arrowsSize="xs"
      icon={<Icon size="s" name="icons/user_menu/bonus" />}
      classNames={{
        headerClassName: styles.header
      }}
    >
      <InputField
        name="promo"
        placeholder="web.registration.promocode.placeholder"
        data-role="register-promo-input"
        size="m"
        analyticsCallback={analyticsCallback}
      />
    </Accordion>
  );
};
