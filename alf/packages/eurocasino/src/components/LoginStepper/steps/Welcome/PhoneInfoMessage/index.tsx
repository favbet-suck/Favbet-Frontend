import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

export const PhoneInfoMessage = () => {
  const { t } = useI18n();

  return (
    <Box top="xs">
      <AText size="s" color="input_help_txt">
        {t('web.login.phone.info1')}
        &nbsp;
        <AText breed="B">{t('web.login.phone.info2')}</AText>
        &nbsp;
        {t('web.login.phone.info3')}
      </AText>
    </Box>
  );
};
