import { FC } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { icons } from '../../../constants';

import styles from './index.module.css';

export type Data = {
  address: string;
  city: string;
  secretCode: string;
  order: number;
};

interface WithdrawResult {
  data: Partial<Data>;
  isAvaza?: boolean;
}

export const WithdrawResult: FC<WithdrawResult> = ({
  data,
  isAvaza = false
}) => {
  const { t } = useI18n();
  const { swWithdraw } = useGeneralRoutes();
  const { address, city, secretCode, order } = data;

  return (
    <Box direction="column" align="center" className={styles.wrapper}>
      <Box direction="column" align="center" className={styles.formWrapper}>
        <Image name={icons.SUCCESS} alt="success" className={styles.img} />
        <Box className={styles.row} padding="s 0">
          <AText color="po_txt_color_3" breed="R" size="m">
            {t('personalOffice.balance.withdraw.city')}
          </AText>
          <AText color="po_txt_color_1" breed="B" size="m">
            {city}
          </AText>
        </Box>
        <Box className={styles.row} padding="s 0">
          <AText color="po_txt_color_3" breed="R" size="m">
            {t('personalOffice.balance.withdraw.address')}
          </AText>
          <AText color="po_txt_color_1" breed="B" size="m">
            {address}
          </AText>
        </Box>
        <Box className={styles.row} padding="s 0">
          <AText color="po_txt_color_3" breed="R" size="m">
            {t('personalOffice.balance.withdraw.orderNumber')}
          </AText>
          <AText color="po_txt_color_1" breed="B" size="m">
            {order}
          </AText>
        </Box>
        <Box className={styles.row} padding="s 0">
          <AText color="po_txt_color_3" breed="R" size="m">
            {t('personalOffice.balance.withdraw.secretCode')}
          </AText>
          <AText color="po_txt_color_1" breed="B" size="m">
            {secretCode}
          </AText>
        </Box>
        <Box className={styles.notification} padding="s 0">
          <AText breed="B" size="m" color="po_txt_color_1" align="center">
            {t('personalOffice.balance.withdraw.cashdesk.withdrawNotification')}
          </AText>
        </Box>
        {isAvaza && (
          <Box
            direction="column"
            className={styles.notification}
            top="s"
            gap="m"
          >
            <AText breed="B" size="m" color="po_txt_color_1" align="center">
              {t('personalOffice.balance.withdraw.cashdesk.accepted')}
            </AText>
            <Button
              intent="primary"
              size="l"
              fullWidth={true}
              component={LocalizedLink}
              to={swWithdraw}
            >
              <AText breed="B">
                {t('personalOffice.balance.withdraw.cashdesk.ok')}
              </AText>
            </Button>
          </Box>
        )}
      </Box>
    </Box>
  );
};
