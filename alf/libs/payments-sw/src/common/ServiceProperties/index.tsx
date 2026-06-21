import { FC } from 'react';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { useGetServiceProperties } from '../../hooks';

import styles from './index.module.css';

interface ServicePropertiesProps {
  withLimits?: boolean;
  customServiceWrapper?: string;
  isCrypto?: boolean;
}

export const ServiceProperties: FC<ServicePropertiesProps> = ({
  withLimits,
  customServiceWrapper = '',
  isCrypto = false
}) => {
  const { t } = useI18n();
  const { amount, type, limits } = useGetServiceProperties(withLimits);
  const { min, max } = limits;

  if (!(amount || type || min || max)) {
    return null;
  }

  const depositSpeedLabel = isCrypto
    ? 'web.balance.deposit.makedeposit.blockchain'
    : 'personalOffice.balance.sw.forms.makeDeposit.instant';

  return (
    <Box top="m" className={customServiceWrapper} wrap={true}>
      <Box>
        {amount && (
          <Box className={styles.amountWrapper} right="m">
            <AText breed="R" size="s" color="po_txt_color_3">
              {t('personalOffice.balance.sw.forms.fee')}
            </AText>
            <Box left="xs">
              <AText breed="R" size="s" color="po_txt_color_1">
                {amount}
              </AText>
            </Box>
          </Box>
        )}
        {type && (
          <Box right="m">
            <AText
              className={styles.typeLabel}
              breed="R"
              size="s"
              color="po_txt_color_3"
            >
              {t('personalOffice.balance.sw.forms.makeDeposit')}
            </AText>
            <Box left="xs">
              <AText breed="R" size="s" color="po_txt_color_1">
                {t(depositSpeedLabel)}
              </AText>
            </Box>
          </Box>
        )}
      </Box>
      <Box>
        {min && (
          <Box right="m">
            <AText breed="R" size="s" color="po_txt_color_3">
              {t('web.personalOffice.balance.sw.minAmount')}
            </AText>
            <Box left="xs">
              <AText breed="R" size="s" color="po_txt_color_1">
                {min}
              </AText>
            </Box>
          </Box>
        )}
        {max && (
          <Box right="m">
            <AText breed="R" size="s" color="po_txt_color_3">
              {t('web.personalOffice.balance.sw.maxAmount')}
            </AText>
            <Box left="xs">
              <AText breed="R" size="s" color="po_txt_color_1">
                {max}
              </AText>
            </Box>
          </Box>
        )}
      </Box>
    </Box>
  );
};
