import { AText, Box } from '@alf/uikit';
import { useGetNumberOfDecimalPlaces } from '@namespace/common';
import { formatNumToAmount } from '@namespace/games';
import { useI18n } from '@namespace/i18n';
import DateTime from '../components/DateTime';
import { useTournamentPrizeByCurrency } from '../hooks/useTournamentPrizeByCurrency';

import styles from './index.module.css';

export const PrizeAndTimer = ({
  promoData,
  showTimerInsteadPeriod,
  activePromoType
}) => {
  const { t } = useI18n();
  const numberOfDecimalPlaces = useGetNumberOfDecimalPlaces();
  const { periodStart, periodEnd, settingsPerCurrency } = promoData;

  const { tournamentPrize, tournamentCurrency } =
    useTournamentPrizeByCurrency(settingsPerCurrency);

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
                direction="ltr"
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
