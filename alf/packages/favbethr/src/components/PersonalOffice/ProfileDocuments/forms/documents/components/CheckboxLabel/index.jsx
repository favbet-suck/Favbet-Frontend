import { AText } from '@alf/uikit';
import { LocalizedLink, useI18n } from '@namespace/i18n';

export const CheckboxLabel = () => {
  const { t } = useI18n();

  return (
    <AText component="span" size="m">
      {t('web.personaloffice.documents.consent.reading1')}
      &nbsp;
      <AText
        size="m"
        color="txt_link"
        component={LocalizedLink}
        to="/notice-of-biometric-data-consent"
        target="_blank"
      >
        {t('web.personaloffice.documents.consent.reading2')}
      </AText>
      {t('web.personaloffice.documents.consent.reading3')}
    </AText>
  );
};
