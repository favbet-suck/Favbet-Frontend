import { AText, Box } from '@alf/uikit';
import { useSiteSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { BonusesDropDown } from '../BonusesDropDown';

import styles from './index.module.css';

export const BonusSelectWelcomePack = ({
  setActiveBonusId,
  activeBonusId,
  affiliateId,
  isEnableWelcomePack,
  showLabel
}) => {
  const { t } = useI18n();
  const { welcomePacks = [] } = useSiteSettings();

  if (welcomePacks.length === 0 || !isEnableWelcomePack) {
    return null;
  }

  return (
    <Box direction="column" gap="s" className={styles.bonusWrapper}>
      {showLabel && (
        <AText breed="R" size="m" color="accent_color_6">
          {t('web.personaloffice.deposit.bonuses.active')}
        </AText>
      )}
      <BonusesDropDown
        bonuses={welcomePacks}
        activeBonusId={activeBonusId}
        handleSelectBonus={setActiveBonusId}
        affiliateId={affiliateId}
      />
    </Box>
  );
};
