import { ComponentType, type ReactNode } from 'react';
import { EmptyState } from '@alf/uikit';
import { useHead } from '@namespace/common';
import { COLOR_SCHEME_DARK } from '@namespace/helpers';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { useColorScheme } from '@namespace/themes';

import styles from './index.module.css';

type EmptyScreenImage = {
  light: string;
  dark: string;
};

type LinkType = ComponentType<{
  to: string;
  className?: string;
  children?: ReactNode;
}>;

type EmptyState404Props = {
  imageType?: EmptyScreenImage;
  Link?: LinkType;
  linkPath?: string;
  linkText?: string;
  text: string;
};

export const EmptyState404 = ({
  imageType,
  Link = LocalizedLink as LinkType,
  linkPath,
  linkText: linkTextProp,
  text
}: EmptyState404Props) => {
  const { t } = useI18n();
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme.selectedColorMode === COLOR_SCHEME_DARK;
  const linkText = linkTextProp || t('home');

  const src = imageType?.[isDark ? 'dark' : 'light'];

  useHead({
    meta: [{ name: 'prerender-status-code', content: '404' }]
  });

  return (
    <EmptyState
      image={src}
      Link={Link}
      linkPath={linkPath}
      linkText={linkText}
      text={text}
      className={styles.wrapper404}
      classNames={{
        containerClassName: styles.empty404,
        imageClassName: styles.image404,
        textClassName: styles.text404,
        subTextClassName: styles.subText404,
        homeLinkClassName: styles.homeLink404
      }}
    />
  );
};
