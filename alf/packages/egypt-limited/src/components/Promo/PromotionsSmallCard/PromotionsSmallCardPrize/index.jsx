import { AText, Box } from '@alf/uikit';
import { useGetNumberOfDecimalPlaces } from '@namespace/common';
import { formatNumToAmount } from '@namespace/games';
import { useI18n } from '@namespace/i18n';
import { useTournamentPrizeByCurrency } from '../../hooks/useTournamentPrizeByCurrency';

import styles from '../index.module.css';

export const PromotionsSmallCardPrize = ({ promo }) => {
  const { t } = useI18n();
  const { promoId, titleTranslationKey, settingsPerCurrency = [] } = promo;

  const { tournamentPrize, tournamentCurrency } =
    useTournamentPrizeByCurrency(settingsPerCurrency);

  const numberOfDecimalPlaces = useGetNumberOfDecimalPlaces();

  const formattedTournamentPrize = tournamentPrize
    ? formatNumToAmount({
        num: Number(tournamentPrize),
        showCents: false,
        numberOfDecimalPlaces
      })
    : null;

  return (
    <Box
      direction="column"
      justify="end"
      align="start"
      padding="s"
      className={styles.tournamentTitle}
    >
      {formattedTournamentPrize && (
        <Box direction="column" gap="xs">
          <AText breed="R" size="xs" color="txt_color_1">
            {t('web.tournaments.prize.label')}
          </AText>
          <Box gap="xs">
            <AText
              className={styles.smallCardPrizeTxt}
              breed="BU"
              size="l"
              color="accent_color_2"
              direction="ltr"
            >
              {formattedTournamentPrize}
            </AText>
            <AText
              className={styles.smallCardPrizeTxt}
              breed="BU"
              size="l"
              color="accent_color_2"
            >
              {tournamentCurrency}
            </AText>
          </Box>
        </Box>
      )}
      <Box padding="s 0 0 0" className={styles.tournamentTitleTxtWrapper}>
        <AText breed="BU" size="xs" overflow="ellipsis">
          {t(`${titleTranslationKey}`, promoId)}
        </AText>
      </Box>
    </Box>
  );
};
