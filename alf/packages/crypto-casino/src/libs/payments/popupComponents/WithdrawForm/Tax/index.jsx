import { AText, Box, InfoMessage } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { useCryptoWallets } from '@namespace/user/src/store';

import styles from '../index.module.css';

export const Tax = ({
  targetCurrency = '',
  amountHint = '',
  hasBlockchainFee = true
}) => {
  const { t } = useI18n();
  const { baseBalance, bonusBalance } = useCryptoWallets(targetCurrency);

  return (
    <Box direction="column" gap="s">
      <Box direction="column" className={styles.taxWrapper}>
        <Box direction="column" gap="xs">
          <AText size="s" color="input_help_txt">
            {`${t('web.withdrawals.input.amount.hint.2')} ${Number(baseBalance).toFixed(8)} ${targetCurrency}`}
          </AText>
          <AText size="s" color="input_help_txt">
            {`${amountHint}, ${t('web.withdrawals.input.amount.hint.3')} ${Number(bonusBalance).toFixed(8)} ${targetCurrency}`}
          </AText>
        </Box>
        {hasBlockchainFee && (
          <Box
            className={styles.taxBlockchainWrapper}
            padding="s"
            direction="column"
          >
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
        <AText color="input_help_txt" size="s">
          {t('web.withdrawals.notification.processing_time.text.line1')}
        </AText>
        <br />
        <AText color="input_help_txt" size="s">
          {t('web.withdrawals.notification.processing_time.text.line2')}
        </AText>
      </InfoMessage>
    </Box>
  );
};
