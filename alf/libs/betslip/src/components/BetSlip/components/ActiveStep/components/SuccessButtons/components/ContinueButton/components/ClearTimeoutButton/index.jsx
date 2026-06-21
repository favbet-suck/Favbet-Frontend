import { useEffect, useState } from 'react';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { CLEAR_COUPON_TIMEOUT } from '../../../../../../../../../../hooks/useClearBetSlipTimeout';

export const ClearTimeoutButton = () => {
  const { t } = useI18n();
  const [clearTimeout, setClearTimeout] = useState(CLEAR_COUPON_TIMEOUT / 1000);

  useEffect(() => {
    const id = setInterval(
      () => setClearTimeout((prevTimeout) => Math.max(prevTimeout - 1, 0)),
      1000
    );

    return () => clearInterval(id);
  }, []);

  return (
    <Box direction="column" align="center">
      <AText data-role="betslip-button-сontionue" size="m" breed="BU">
        {t('betslip.success.button.continue')}
      </AText>
      <AText data-role="betslip-button-clear-in" size="s" breed="R">
        {t('betslip.success.button.autoClearIn', [clearTimeout])}
      </AText>
    </Box>
  );
};
