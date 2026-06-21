import { AText, Box, InfoMessage } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { useCryptoWallets } from '@namespace/user/src/store';

import styles from '../index.module.css';

export const Tax = ({ targetCurrency = '', hasBlockchainFee = true }) => {
  const { t } = useI18n();
  const { baseBalance, bonusBalance } = useCryptoWallets(targetCurrency);

  return (
    <Box gap="ms" direction="column">
      <Box direction="column" gap="s">
        <Box justify="between">
          <AText size="s" color="input_help_txt">
            {t('web.withdrawals.input.amount.hint.2')}
            &nbsp;
            <AText size="s" breed="B" color="input_txt">
              {`${targetCurrency} ${Number(baseBalance).toFixed(8)}`}
            </AText>
          </AText>
          <AText size="s" color="input_help_txt">
            {t('web.withdrawals.input.amount.hint.3')}
            &nbsp;
            <AText size="s" breed="B" color="input_txt">
              {`${targetCurrency} ${Number(bonusBalance).toFixed(8)}`}
            </AText>
          </AText>
        </Box>
        {hasBlockchainFee && (
          <Box className={styles.taxWrapper} padding="s" direction="column">
            <AText color="input_help_txt" size="s">
              {t('web.withdrawals.notification.blockchain_fee')}
            </AText>
          </Box>
        )}
      </Box>
      <InfoMessage
        color="input_border_focus_1"
        icon="icons/general/state/info"
        className={styles.infoMsgWrapper}
        iconWrapClassName={styles.iconWrap}
      >
        <AText color="txt_color_1">
          {t('web.withdrawals.notification.processing_time.text.line1')}
        </AText>
        <br />
        <AText color="txt_color_1">
          {t('web.withdrawals.notification.processing_time.text.line2')}
        </AText>
      </InfoMessage>
    </Box>
  );
};
