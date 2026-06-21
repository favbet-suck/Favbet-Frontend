import { AText } from '@alf/uikit';
import { LocalizedLink, useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const CheckboxLabel = () => {
  const { t } = useI18n();

  return (
    <AText component="span" size="m">
      {t('register.steps.welcome.confirmRulesAgreements')}
      <AText
        data-role="register-link-agreement"
        breed="R"
        color="txt_color_1"
        component={LocalizedLink}
        to="/offer_agreement"
        className={styles.link}
        target="_blank"
      >
        {t('register.steps.welcome.confirmRulesAgreement_1')}
      </AText>
      <AText
        data-role="register-link-conditions"
        breed="R"
        color="txt_color_1"
        component={LocalizedLink}
        to="/terms_and_conditions"
        className={styles.link}
        target="_blank"
      >
        {t('register.steps.welcome.confirmRulesAgreement_2')}
      </AText>
      <AText
        data-role="register-link-policy"
        breed="R"
        color="txt_color_1"
        component={LocalizedLink}
        to="/privacy_policy"
        className={styles.link}
        target="_blank"
      >
        {t('register.steps.welcome.confirmRulesAgreement_3')}
      </AText>
    </AText>
  );
};
