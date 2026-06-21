import { FC } from 'react';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';

type SportPaySuccessScreenProps = {
  traceId: number;
};

export const SportPaySuccessScreen: FC<SportPaySuccessScreenProps> = ({
  traceId
}) => {
  const { t } = useI18n();
  return (
    <Box margin="l 0 0" align="center" direction="column" gap="m">
      <Image name="general/confirm" />
      <Box align="center" direction="column" gap="m">
        <Box direction="column" align="center">
          <AText size="l" color="po_txt_color_1" breed="R">
            {t('web.payments.sportPay.successMessage.part1')}
          </AText>
          <AText size="l" color="po_txt_color_1" breed="R">
            {t('web.payments.sportPay.successMessage.part2')}
          </AText>
        </Box>
        <AText size="l" color="po_txt_color_1" breed="R">
          {t('web.payments.sportPay.successMessage.part3', [traceId])}
        </AText>
      </Box>
    </Box>
  );
};
