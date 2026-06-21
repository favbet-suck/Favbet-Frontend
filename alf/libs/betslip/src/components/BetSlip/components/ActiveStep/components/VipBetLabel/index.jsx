import { AText, Box, Link } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useColorScheme } from '@namespace/themes';

import styles from './index.module.css';

export const VipBetLabel = ({ className = '' }) => {
  const { t } = useI18n();
  const { vipStakeDetails } = useGeneralRoutes();
  const {
    colorScheme: { selectedColorMode }
  } = useColorScheme();

  return (
    <Box
      justify="between"
      align="center"
      className={`${styles.content} ${className}`}
    >
      <Box align="center">
        <Icon
          name={`icons/vip_betting/${selectedColorMode === 'dark' ? 'diamond_dark' : 'diamond'}`}
          fill="currentColor"
          size="s"
          className={styles.icon}
        />
        <AText
          breed="B"
          size="m"
          color="betslip_txt_color_1"
          data-role="vip-bet-available"
        >
          {t('betslip.vipBet.title')}
        </AText>
      </Box>
      <Link
        Component={LocalizedLink}
        to={vipStakeDetails || '/vip-page/vip_bet/'}
        breed="R"
        size="s"
        color="accent_color_4"
        target="_blank"
        decoration="underline"
        data-role="vip-bet-details"
        componentClassName={styles.link}
      >
        {t('betslip.vipBet.linkTitle')}
      </Link>
    </Box>
  );
};
