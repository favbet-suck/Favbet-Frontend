import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

type WagerInfoProps = {
  isGameWagerExcluded?: boolean;
};

export const WagerInfo: React.FC<WagerInfoProps> = ({
  isGameWagerExcluded
}) => {
  const { t } = useI18n();

  return (
    <Box className={styles.wagerBlock} direction="column">
      <AText color="txt_color_4" size="xs" align="center">
        {t(`web.games.${isGameWagerExcluded ? t('nowager') : t('iswager')}`)}
      </AText>
    </Box>
  );
};
