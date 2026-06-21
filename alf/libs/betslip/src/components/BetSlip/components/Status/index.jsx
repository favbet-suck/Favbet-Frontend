import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { VIP_BETSLIP_INFO_ERRORS } from '../../../../constants';

import styles from './index.module.css';

const icons = {
  success: 'success',
  error: 'error',
  info: 'info'
};

const getIconName = (type, kind) => {
  if (kind === 'warn') {
    return 'icons/general/state/warning';
  }

  return `icons/general/alert/${icons[type]}`;
};

const codesToTranslationKeyMap = {
  1439: 'betslip.policy.error'
};

/**
 * MyBetsBet status
 * @param type should be 'success' or 'error' or 'info
 * @param kind
 * @param {array} messages
 * @param acceptedBetSum
 * @param possibleBetSum
 * @param betSum
 * @param code
 */
const Status = ({
  type = 'success',
  kind,
  messages,
  acceptedBetSum = '',
  possibleBetSum = '',
  betSum,
  code = 0
}) => {
  const { t } = useI18n();

  const error = messages?.join('. ');
  const infoMessage = (
    <>
      <Box align="center">
        <AText
          size="s"
          color="notification_txt_color_1"
          breed="B"
          className={styles.betSumLeft}
        >
          {betSum}
        </AText>
        <AText
          size="s"
          color="notification_txt_color_1"
          data-role="vip-bet-rejected"
        >
          {t(`betslip.status.rejectedBetSum1_${code}`)}
        </AText>
      </Box>
      <AText size="s" color="notification_txt_color_1">
        {t(`betslip.status.rejectedBetSum2_${code}`)}
      </AText>
      <AText
        size="s"
        color="notification_txt_color_1"
        breed="B"
        className={styles.infoBet}
      >
        {possibleBetSum}
      </AText>
      <AText size="s" color="notification_txt_color_1">
        {t(`betslip.status.rejectedBetSum3_${code}`)}
      </AText>
    </>
  );

  let message;

  switch (type) {
    case 'success':
      message = (
        <AText data-role="vip-bet-accepted">
          <AText size="s" color="betslip_txt_color_3">
            {t('betslip.status.acceptedBetSum')}
          </AText>
          <AText
            size="s"
            color="betslip_txt_color_3"
            breed="B"
            className={styles.infoBet}
          >
            {acceptedBetSum}
          </AText>
          <AText size="s" color="betslip_txt_color_3">
            {t('betslip.status.acceptedBetSum2')}
          </AText>
        </AText>
      );
      break;
    case 'error': {
      const translaitonKey = codesToTranslationKeyMap[code];

      message = translaitonKey ? t(translaitonKey) : error;

      break;
    }
    case 'info':
    default:
      message = VIP_BETSLIP_INFO_ERRORS.includes(code) ? infoMessage : error;
  }

  return (
    <Box
      data-role={`betslip-status-${type}`}
      align="center"
      padding="s m"
      className={`${styles.betStatus} ${styles[type]}`}
    >
      <Box flexShrink={1} right="xs">
        {type && (
          <Icon
            size="s"
            color="betslip_txt_color_3"
            name={getIconName(type, kind)}
          />
        )}
      </Box>
      <AText size="s" color="betslip_txt_color_3" className={styles.infoTitle}>
        {message}
      </AText>
    </Box>
  );
};

export default Status;
