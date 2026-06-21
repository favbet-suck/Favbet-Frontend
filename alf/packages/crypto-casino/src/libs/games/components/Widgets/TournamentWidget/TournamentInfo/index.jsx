import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const TournamentInfo = ({
  titleTranslationKey,
  formattedTournamentPrize,
  descriptionTranslationKey,
  logoPath,
  promoId,
  colorPattern
}) => {
  const { t } = useI18n();

  return (
    <Box direction="column" className={styles.wrapper}>
      {logoPath && (
        <Box className={styles.logoWrapper}>
          <img src={logoPath} className={styles.logo} alt="provider logo" />
        </Box>
      )}
      <AText className={styles.title} typeface="secondaryExtra">
        {t(titleTranslationKey, promoId)}
      </AText>
      {descriptionTranslationKey && (
        <AText className={styles.description} typeface="secondary">
          {t(descriptionTranslationKey, promoId)}
        </AText>
      )}
      {formattedTournamentPrize && (
        <Box gap="xs" align="center" className={styles.prizeWrapper}>
          <AText typeface="secondary" size="l">
            {t('web.tournaments.widget.prizepool')}
          </AText>
          <AText
            className={styles.prizePool}
            style={{
              backgroundColor: colorPattern || 'transparent'
            }}
            typeface="secondary"
            size="l"
          >
            {formattedTournamentPrize}
          </AText>
        </Box>
      )}
    </Box>
  );
};
