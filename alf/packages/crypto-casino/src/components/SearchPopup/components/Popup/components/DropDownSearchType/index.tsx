import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { SEARCH_OPTIONS } from '../../../../constants';
import { SearchPopupType } from '../../../../types';
import { Option } from '../Option';

import styles from './index.module.css';

type DropDownSearchTypeProps = {
  openedPopupType?: SearchPopupType;
  onSearchTypeChange: (type: SearchPopupType) => void;
  ref?: React.Ref<HTMLDivElement>;
};

export const DropDownSearchType = ({
  openedPopupType,
  onSearchTypeChange,
  ref
}: DropDownSearchTypeProps) => {
  const { t } = useI18n();

  return (
    <Box className={styles.container} ref={ref} direction="column">
      <AText size="l" color="po_txt_color_3" className={styles.searchInLabel}>
        {t('casinoGames.searchPopup.searchIn')}
      </AText>
      {SEARCH_OPTIONS.map(({ type, icon, labelKey }) => {
        const isActive = openedPopupType === type;

        return (
          <Option
            key={type}
            icon={icon}
            label={t(labelKey)}
            className={clsx(styles.option, isActive && styles.active)}
            onClick={() => onSearchTypeChange(type)}
            isActive={isActive}
          />
        );
      })}
    </Box>
  );
};
