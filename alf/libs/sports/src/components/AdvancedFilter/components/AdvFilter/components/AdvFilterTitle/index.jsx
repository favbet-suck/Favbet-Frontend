import { AText, Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { FilterIcon } from '../../../../../../common/AdvFilter/FilterIcon';
import { AdvFilterCloseButton } from './AdvFilterCloseButton';

import styles from './index.module.css';

export const AdvFilterTitle = ({ className }) => {
  const { t } = useI18n();
  const { isDesktop } = useDeviceStore();

  return (
    <Box gap="s" align="center" className={className}>
      <FilterIcon />
      <AText breed="BU" color="sm_txt_color_1" size="xl">
        {t('sportsBook.sportsMenu.advFilter.title')}
      </AText>
      {!isDesktop && (
        <AdvFilterCloseButton className={styles.closeIconWrapper} />
      )}
    </Box>
  );
};
