import { useContext } from 'react';
import { AText, Box } from '@alf/uikit';
import { SiteSettingsContext } from '@namespace/cms';
import { useGetNumberOfDecimalPlaces } from '@namespace/common';
import { formatNumToAmount } from '@namespace/games';
import { useI18n } from '@namespace/i18n';
import { getTournamentPrizeByCurrency } from '@namespace/promotions';
import { useActiveWalletFields } from '@namespace/user/src/store';

import styles from '../index.module.css';

export const PromotionsSmallCardPrize = ({ promo }) => {
  const [settings] = useContext(SiteSettingsContext);
  const { t } = useI18n();
  const { promoId, titleTranslationKey, settingsPerCurrency = [] } = promo;

  const { currency: userCurrency = null } = useActiveWalletFields(['currency']);
  const { siteConfig } = settings;
  const { defaultCurrency } = siteConfig;
  const currentCurrency = userCurrency || defaultCurrency;
  const numberOfDecimalPlaces = useGetNumberOfDecimalPlaces();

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
      direction="column"
      justify="end"
      align="start"
      padding="s"
      className={styles.tournamentTitle}
    >
      {formattedTournamentPrize && (
        <Box direction="column">
          <AText breed="R" size="xs" color="txt_color_1">
            {t('web.tournaments.prize.label')}
          </AText>
          <Box gap="xs">
            <AText
              className={styles.smallCardPrizeTxt}
              breed="BU"
              size="s"
              color="accent_color_2"
            >
              {formattedTournamentPrize}
            </AText>
            <AText
              className={styles.smallCardPrizeTxt}
              breed="BU"
              size="s"
              color="accent_color_2"
            >
              {tournamentCurrency}
            </AText>
          </Box>
        </Box>
      )}
      <Box padding="s 0 0" className={styles.tournamentTitleTxtWrapper}>
        <AText breed="BU" size="xs" overflow="ellipsis">
          {t(`${titleTranslationKey}`, promoId)}
        </AText>
      </Box>
    </Box>
  );
};
