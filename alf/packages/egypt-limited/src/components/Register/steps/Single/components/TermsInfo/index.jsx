import { AText, Box } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';

export const TermsInfo = () => {
  const { t } = useI18n();
  const { termsAndConditions, privacyPolicy } = useGeneralRoutes();
  return (
    <Box top="s" justify="center">
      <AText color="input_help_txt" size="xs" align="center">
        {t('web.registration.terms-info.part1')}
        &nbsp;
        <AText
          color="txt_link"
          size="xs"
          target="_blank"
          component={LocalizedLink}
          to={termsAndConditions}
          data-role="reg-link-to-terms"
        >
          {t('web.registration.terms-info.terms-link')}
        </AText>
        &nbsp;
        {t('web.registration.terms-info.and')}
        &nbsp;
        <AText
          color="txt_link"
          size="xs"
          target="_blank"
          component={LocalizedLink}
          to={privacyPolicy}
          data-role="reg-link-to-terms"
        >
          {t('web.registration.terms-info.privacy-link')}
        </AText>
        &nbsp;
        {t('web.registration.terms-info.part2')}
      </AText>
    </Box>
  );
};
