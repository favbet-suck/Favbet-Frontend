import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { useGetServiceProperties } from '@namespace/payments-sw';

import styles from './index.module.css';

export const ServiceProperties = ({
  withLimits,
  customServiceWrapper = ''
}) => {
  const { t } = useI18n();
  const { amount, type, limits } = useGetServiceProperties(withLimits);

  const { min, max } = limits;

  if (!(amount || type || min || max)) {
    return null;
  }

  return (
    <Box className={clsx(customServiceWrapper, styles.wrapper)} wrap={true}>
      <Box>
        {amount && (
          <Box align="center" right="m">
            <AText breed="R" size="s" color="po_txt_color_3">
              {t('personalOffice.balance.sw.forms.fee')}
            </AText>
            <Box left="xs">
              <AText breed="B" size="s" color="po_txt_color_1">
                {amount}
              </AText>
            </Box>
          </Box>
        )}
        {type && (
          <Box align="center" right="m">
            <AText breed="R" size="s" color="po_txt_color_3">
              {t('personalOffice.balance.sw.forms.makeDeposit')}
            </AText>
            <Box left="xs">
              <AText breed="B" size="s" color="po_txt_color_1">
                {t(`personalOffice.balance.sw.forms.makeDeposit.${type}`)}
              </AText>
            </Box>
          </Box>
        )}
      </Box>
      <Box>
        {min && (
          <Box align="center" right="m">
            <AText breed="R" size="s" color="po_txt_color_3">
              {t('web.personalOffice.balance.sw.minAmount')}
            </AText>
            <Box left="xs">
              <AText breed="B" size="s" color="po_txt_color_1">
                {t('web.personalOffice.balance.sw.minAmountSum', [min])}
              </AText>
            </Box>
          </Box>
        )}
        {max && (
          <Box align="center" right="m">
            <AText breed="R" size="s" color="po_txt_color_3">
              {t('web.personalOffice.balance.sw.maxAmount')}
            </AText>
            <Box left="xs">
              <AText breed="B" size="s" color="po_txt_color_1">
                {t('web.personalOffice.balance.sw.maxAmountSum', [max])}
              </AText>
            </Box>
          </Box>
        )}
      </Box>
    </Box>
  );
};
