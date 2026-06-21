import { FC } from 'react';
import clsx from 'clsx';
import { Box, Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { useColorScheme } from '@namespace/themes';

import styles from './index.module.css';

type CookieManagementButtonsProps = {
  customizeCookie: boolean;
  shadowBottom?: boolean;
  onAllowAllClick: () => void;
  onAllowSelectionClick: () => void;
  onUseOnlyNecessaryClick: () => void;
  onCustomizeCookieClick: () => void;
};

export const CookieManagementButtons: FC<CookieManagementButtonsProps> = ({
  shadowBottom,
  customizeCookie,
  onAllowAllClick,
  onAllowSelectionClick,
  onCustomizeCookieClick,
  onUseOnlyNecessaryClick
}) => {
  const { t } = useI18n();

  const { isDarkModeEnabled } = useColorScheme();

  return (
    <Box
      className={clsx([
        styles.buttonsWrapper,
        // * This was not a change in the design system, so for now, we're leaving it as hardcoded, and we'll replace it after we resolve it with the designers.
        shadowBottom && !isDarkModeEnabled && styles.shadow,
        shadowBottom && isDarkModeEnabled && styles.darkShadow
      ])}
      justify="between"
      data-testid="cookie-management-buttons"
    >
      <Box
        className={styles.secondaryButtonsWrapper}
        data-testid="secondary-buttons-wrapper"
      >
        <Button
          className={clsx(styles.btn, styles.onlyNecessaryButton)}
          intent="quaternary"
          actionType="color3"
          onClick={onUseOnlyNecessaryClick}
          size="l"
          data-testid="use-only-necessary-button"
          data-role="cookies-modal-only-necessary-button"
        >
          {t('cookieManagement.button.use.only.necessary')}
        </Button>
        {!customizeCookie && (
          <Button
            className={clsx(styles.btn)}
            intent="quaternary"
            actionType="color3"
            onClick={onCustomizeCookieClick}
            size="l"
            data-testid="customize-cookie-button"
          >
            {t('cookieManagement.button.customize.cookie')}
          </Button>
        )}
        {customizeCookie && (
          <Button
            className={clsx(styles.btn)}
            intent="quaternary"
            actionType="color3"
            onClick={onAllowSelectionClick}
            size="l"
            data-testid="allow-selection-button"
            data-role="cookies-modal-allow-selection-button"
          >
            {t('cookieManagement.button.allow.selection')}
          </Button>
        )}
      </Box>
      <Button
        className={styles.allowAllButton}
        intent="quaternary"
        actionType="color3"
        onClick={onAllowAllClick}
        size="l"
        data-testid="allow-all-button"
        data-role="cookies-modal-allow-all-button"
      >
        {t('cookieManagement.button.allow.all')}
      </Button>
    </Box>
  );
};
