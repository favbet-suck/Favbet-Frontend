import { FC } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useNativeAppStore } from '../../store/store';

import styles from './index.module.css';

interface NativeAppsLinkProps {
  className?: string;
  isDisabled?: boolean;
  isCustomFooter?: boolean;
}

export const NativeAppsLink: FC<NativeAppsLinkProps> = ({
  className = '',
  isDisabled = false,
  isCustomFooter = false
}) => {
  const { androidLink, iosLink } = useNativeAppStore();
  const { t } = useI18n();

  return (
    <Box
      data-role="nativeAppsLink"
      className={clsx([styles.container, className])}
    >
      {!!iosLink && (
        <Box
          align="center"
          gap="s"
          className={clsx([
            styles.linkContainer,
            isCustomFooter && styles.tabletFooter
          ])}
          onClick={() => !isDisabled && window.open(iosLink, '_blank')}
        >
          <div>
            <Icon
              name="icons/user_menu/footer/app-store"
              color="footer_bg_color_1"
              size="l"
            />
          </div>
          <Box direction="column">
            <AText color="footer_bg_color_1" size="xs">
              {t('web.nativebadges.ios.download')}
            </AText>
            <AText color="footer_bg_color_1" size="m" breed="B">
              App Store
            </AText>
          </Box>
        </Box>
      )}
      {!!androidLink && (
        <Box
          align="center"
          gap="s"
          className={clsx([
            styles.linkContainer,
            isCustomFooter && styles.tabletFooter
          ])}
          onClick={() => !isDisabled && window.open(androidLink, '_self')}
        >
          <div>
            <Icon
              name="icons/user_menu/footer/android"
              color="footer_bg_color_1"
              size="l"
            />
          </div>
          <Box direction="column">
            <AText color="footer_bg_color_1" size="xs">
              {t('web.nativebadges.android.download')}
            </AText>
            <AText color="footer_bg_color_1" size="m" breed="B">
              Android
            </AText>
          </Box>
        </Box>
      )}
    </Box>
  );
};
