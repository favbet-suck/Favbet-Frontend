import React, { FC } from 'react';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { useGetServiceProperties } from '../../../hooks';

type UnverifiedUserServicePropertiesProps = {
  customServiceWrapper?: string;
};

export const UnverifiedUserServiceProperties: FC<
  UnverifiedUserServicePropertiesProps
> = ({ customServiceWrapper = '' }) => {
  const { t } = useI18n();
  const { amount, limits } = useGetServiceProperties(true);
  const { min, max } = limits;

  return (
    <Box className={customServiceWrapper} wrap={true} direction="column">
      <Box>
        {min && (
          <Box align="center" right="m" top="m">
            <AText breed="R" size="s" color="po_txt_color_3">
              {t('web.monowallet.withdraw.min')}
            </AText>
            <Box left="xs">
              <AText breed="R" size="s" color="po_txt_color_1">
                {min}
              </AText>
            </Box>
          </Box>
        )}
        {max && (
          <Box align="center" right="m" top="m">
            <AText breed="R" size="s" color="po_txt_color_3">
              {t('web.monowallet.withdraw.max')}
            </AText>
            <Box left="xs">
              <AText breed="R" size="s" color="po_txt_color_1">
                {max}
              </AText>
            </Box>
          </Box>
        )}
      </Box>
      {amount && (
        <Box align="center" right="m" top="m">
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
    </Box>
  );
};
