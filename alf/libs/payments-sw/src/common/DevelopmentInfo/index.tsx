import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';

export const DevelopmentInfo = () => {
  const { t } = useI18n();
  return (
    <Box direction="column" justify="center" align="center" gap="ms" top="xxxl">
      <Image width="210px" height="170px" name="payments/developmentIcon" />
      <AText color="po_txt_color_1" breed="R" size="m">
        {t('personalOffice.balance.development.info')}
      </AText>
    </Box>
  );
};
