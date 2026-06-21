import { Box, Toggle } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useI18n } from '@namespace/i18n';
import { useLiteMode } from '../../hooks/useLiteMode';
import { liteModeActions } from '../../store/actions';

import styles from './index.module.css';

const { SET_LITE_MODE } = liteModeActions;

export const LiteModeSwitcher = () => {
  const { t } = useI18n();
  const liteMode = useLiteMode();

  const onToggleLiteMode = () => {
    logAction(LOG_ACTIONS.TOGGLE_LITE_MODE, {
      mode: !liteMode ? 'on' : 'off'
    });
    SET_LITE_MODE(!liteMode);
  };

  return (
    <Box className={styles.container}>
      <Toggle
        label={t('web.modeSwitcher.lite')}
        hint={t('web.profile.lite.mode.info')}
        value={liteMode}
        onToggle={onToggleLiteMode}
        disabled={false}
      />
    </Box>
  );
};
