import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const TournamentHeader = ({
  titleTranslationKey,
  formattedTournamentPrize,
  tournamentCurrency,
  promoId,
  className
}) => {
  const { t, c } = useI18n();

  return (
    <Box direction="column" className={clsx(className, styles.titleWrapper)}>
      <AText className={styles.title} breed="BU" color="txt_color_4" size="l">
        {t(titleTranslationKey, promoId)}
      </AText>
      {formattedTournamentPrize && (
        <Box direction="column" className={styles.prizeContainer}>
          <Box padding="xs m" gap="mxs">
            <AText breed="B" color="txt_color_4" className={styles.prizeSize}>
              {formattedTournamentPrize}
            </AText>
            <AText breed="B" color="txt_color_4" className={styles.prizeSize}>
              {c.formatCurrencySymbol(tournamentCurrency)}
            </AText>
          </Box>
        </Box>
      )}
    </Box>
  );
};
