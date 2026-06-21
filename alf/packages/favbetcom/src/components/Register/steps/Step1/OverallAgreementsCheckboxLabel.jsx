import { AText } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';

import styles from './index.module.css';

const OverallAgreementsCheckboxLabel = () => {
  const { t } = useI18n();
  const { termsAndConditions, privacyPolicy } = useGeneralRoutes();

  return (
    <AText component="span" size="m">
      {t('shortreg.form.confirmterms1')}
      &nbsp;
      <AText
        className={styles.overallAgreementsLink}
        component={LocalizedLink}
        to={termsAndConditions}
        target="_blank"
      >
        {t('shortreg.form.generaltermslink')}
      </AText>
      &nbsp;
      {t('shortreg.form.confirmterms2')}
      &nbsp;
      <AText
        className={styles.overallAgreementsLink}
        component={LocalizedLink}
        to={privacyPolicy}
        target="_blank"
      >
        {t('shortreg.form.privacypolicylink')}
      </AText>
      &nbsp;
      {t('shortreg.form.confirmterms3')}
    </AText>
  );
};

export default OverallAgreementsCheckboxLabel;
