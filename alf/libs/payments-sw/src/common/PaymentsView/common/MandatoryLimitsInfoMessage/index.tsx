import { AText, Box } from '@alf/uikit';
import { useGeneralRoutes, useResponsibleGamblingV2 } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

const MandatoryLimitsInfoMessage = () => {
  const { t } = useI18n();
  const { gamingActivity, responsibleGambling } = useGeneralRoutes();
  const { isResponsibleGamblingV2 } = useResponsibleGamblingV2();
  const redirectUrl = isResponsibleGamblingV2
    ? responsibleGambling
    : gamingActivity;

  return (
    <Box className={styles.infoBox} align="center" flex="1">
      <Icon
        className={styles.icon}
        name="icons/user_menu/responsible"
        color="notification_icon"
        size="l"
      />

      <AText className={styles.textWrapper} component="span">
        <AText color="notification_txt_color_1" breed="B" size="m">
          {t('web.balance.deposit.mandatorylimits.error')}
        </AText>
        &nbsp;
        <AText
          component={LocalizedLink}
          to={redirectUrl}
          color="txt_link"
          breed="B"
          size="m"
        >
          {t('web.balance.deposit.mandatorylimits.error.link')}
        </AText>
      </AText>
    </Box>
  );
};

export default MandatoryLimitsInfoMessage;
