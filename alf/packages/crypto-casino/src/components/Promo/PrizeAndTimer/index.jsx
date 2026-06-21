import { useContext } from 'react';
import { AText, Box } from '@alf/uikit';
import { SiteSettingsContext } from '@namespace/cms';
import { useGetNumberOfDecimalPlaces } from '@namespace/common';
import { formatNumToAmount } from '@namespace/games';
import { useI18n } from '@namespace/i18n';
import { getTournamentPrizeByCurrency } from '@namespace/promotions';
import {
  useActiveWalletFields,
  useBettingCurrency
} from '@namespace/user/src/store';
import DateTime from '../components/DateTime';

import styles from './index.module.css';

export const PrizeAndTimer = ({
  promoData,
  showTimerInsteadPeriod,
  activePromoType
}) => {
  const { t } = useI18n();
  const [settings] = useContext(SiteSettingsContext);
  const bettingCurrency = useBettingCurrency();
  const { currency: userCurrency = null } = useActiveWalletFields(['currency']);
  const { siteConfig } = settings;
  const { defaultCurrency } = siteConfig;
  const numberOfDecimalPlaces = useGetNumberOfDecimalPlaces();
  const { periodStart, periodEnd, settingsPerCurrency } = promoData;
  const currentCurrency = bettingCurrency || userCurrency || defaultCurrency;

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
    <Box
      className={styles.tournamentImagePrizeAndTimer}
      justify="between"
      align="end"
    >
      <Box direction="column">
        {formattedTournamentPrize && (
          <>
            <AText breed="R" size="s" color="txt_color_1">
              {t('web.tournaments.prize.label')}
            </AText>
            <Box gap="s">
              <AText
                className={styles.tournamentImagePrizeTxt}
                breed="BU"
                color="accent_color_2"
              >
                {formattedTournamentPrize}
              </AText>
              <AText
                className={styles.tournamentImagePrizeTxt}
                breed="BU"
                color="accent_color_2"
              >
                {tournamentCurrency}
              </AText>
            </Box>
          </>
        )}
      </Box>

      <Box padding="m 0 0 0">
        <DateTime
          showTimerInsteadPeriod={showTimerInsteadPeriod}
          periodStart={periodStart}
          periodEnd={periodEnd}
          isPromoItem={true}
          dateTextColor="po_txt_color_1"
          dateTextSize="l"
          className={styles.dateTimeWrapper}
          classNamesTimer={{ wrapperColumn: styles.dateTimeWrapperColumn }}
          isColumnDirection={true}
          activePromoType={activePromoType}
          finishedTextColor="state_info"
          isHideWhenFinished={true}
          isPeriodLabelVisible={false}
        />
      </Box>
    </Box>
  );
};
