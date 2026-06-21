import { useContext } from 'react';
import { AText, Box } from '@alf/uikit';
import { SiteSettingsContext } from '@namespace/cms';
import { useGetNumberOfDecimalPlaces } from '@namespace/common';
import { formatNumToAmount } from '@namespace/games';
import { useI18n } from '@namespace/i18n';
import { getTournamentPrizeByCurrency } from '@namespace/promotions';
import { useActiveWalletFields } from '@namespace/user/src/store';
import DateTime from '../../../common/DateTime';

import styles from './index.module.css';

export const PrizeAndTimer = ({
  promoData,
  showTimerInsteadPeriod,
  activePromoType
}) => {
  const { t, c } = useI18n();
  const [settings] = useContext(SiteSettingsContext);
  const { currency: userCurrency = null } = useActiveWalletFields(['currency']);
  const { siteConfig } = settings;
  const { defaultCurrency } = siteConfig;
  const numberOfDecimalPlaces = useGetNumberOfDecimalPlaces();
  const { periodStart, periodEnd, settingsPerCurrency } = promoData;
  const currentCurrency = userCurrency || defaultCurrency;

  const { tournamentPrize, tournamentCurrency } = getTournamentPrizeByCurrency(
    settingsPerCurrency,
    currentCurrency
  );

  const formattedTournamentPrize = tournamentPrize
    ? formatNumToAmount({
        num: Number(tournamentPrize),
        showCents: false,
        numberOfDecimalPlaces
      })
    : null;

  return (
    <Box className={styles.wrapper}>
      <Box className={styles.bg} />
      {formattedTournamentPrize && (
        <Box direction="column" align="center">
          <AText breed="BU" size="m" color="txt_color_1" overflow="ellipsis">
            {t('web.tournaments.prize.label')}
          </AText>
          <Box>
            <AText breed="B" className={styles.prize} color="accent_color_4">
              {formattedTournamentPrize}
            </AText>
            <AText breed="B" className={styles.prize} color="accent_color_4">
              {c.formatCurrencySymbol(tournamentCurrency)}
            </AText>
          </Box>
        </Box>
      )}
      <DateTime
        isWithExtraSpace={true}
        isFinishBtnWithBackground={true}
        showTimerInsteadPeriod={showTimerInsteadPeriod}
        periodStart={periodStart}
        periodEnd={periodEnd}
        isPromoItem={true}
        finishedTextColor="po_txt_color_2"
        dateTextColor="po_txt_color_2"
        dateTextSize="2xl"
        isColumnDirection={true}
        activePromoType={activePromoType}
      />
    </Box>
  );
};
