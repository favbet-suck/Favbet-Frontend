import { AText } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';

export const CheckboxLabel = () => {
  const { termsAndConditions } = useGeneralRoutes();
  const { t } = useI18n();

  return (
    <AText component="span" size="m">
      {t('register.steps.welcome.age21')}
      <AText
        data-role="register-age21-link"
        color="accent_color_6"
        component={LocalizedLink}
        to={termsAndConditions}
        target="_blank"
        breed="B"
        decoration="underline"
      >
        {t('register.steps.welcome.age21.link')}
      </AText>
    </AText>
  );
};
