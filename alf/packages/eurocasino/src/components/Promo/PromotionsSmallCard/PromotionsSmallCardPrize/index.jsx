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
  const { currency: userCurrency = null } = useActiveWalletFields(['currency']);
  const [settings] = useContext(SiteSettingsContext);
  const { t, c } = useI18n();
  const { promoId, titleTranslationKey, settingsPerCurrency = [] } = promo;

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
      padding="0 s s s"
      direction="column"
      gap="s"
      className={styles.tournamentTitle}
    >
      {formattedTournamentPrize && (
        <Box direction="column">
          <AText breed="R" color="txt_color_1" size="s" overflow="ellipsis">
            {t('web.tournaments.prize.label')}
          </AText>
          <AText breed="B" size="l" color="accent_color_2">
            {c.formatCurrencySymbol(tournamentCurrency)}
            {formattedTournamentPrize}
          </AText>
        </Box>
      )}
      <AText breed="BU" size="xs" overflow="ellipsis">
        {t(`${titleTranslationKey}`, promoId)}
      </AText>
    </Box>
  );
};
