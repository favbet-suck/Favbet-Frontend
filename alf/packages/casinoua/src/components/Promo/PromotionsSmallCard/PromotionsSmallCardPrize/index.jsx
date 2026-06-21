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
  const { t, c } = useI18n();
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
      justify={formattedTournamentPrize ? 'end' : 'center'}
      align="center"
      className={styles.tournamentTitle}
    >
      <AText breed="B" size="xs" overflow="ellipsis">
        {t(`${titleTranslationKey}`, promoId)}
      </AText>
      {formattedTournamentPrize && (
        <Box gap="xs">
          <AText breed="B" size="m" color="txt_color_5">
            {c.formatCurrencySymbol(tournamentCurrency)}
          </AText>
          <AText breed="B" size="m" color="txt_color_5">
            {formattedTournamentPrize}
          </AText>
        </Box>
      )}
    </Box>
  );
};
