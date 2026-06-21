import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Switch } from '../../../../../../../../../common/Switch';

import styles from './index.module.css';

export const FilterSwitcher = ({ isChecked, onChange, disabled }) => {
  const { t } = useI18n();

  const onHandleToggle = (checked) => {
    if (!disabled) {
      onChange(checked);
    }
  };

  return (
    <Box
      justify="between"
      padding="s m"
      align="center"
      className={styles.wrapper}
    >
      <AText breed="B" size="m" color="txt_color_1">
        {t('web.wallet_selector.checkbox.hide_empty')}
      </AText>
      <Switch
        value={isChecked}
        isActive={isChecked}
        onChange={onHandleToggle}
        disabled={disabled}
      />
    </Box>
  );
};
