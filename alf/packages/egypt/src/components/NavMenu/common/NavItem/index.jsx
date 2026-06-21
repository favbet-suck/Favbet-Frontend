import { useEffect, useState } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { LocalizedLink } from '@namespace/i18n';

import styles from './index.module.css';

export const NavItem = ({
  isActive,
  onClick,
  logo,
  label,
  link,
  isOpen = true
}) => {
  const [svgContent, setSvgContent] = useState(null);
  const [isError, setIsError] = useState(false);
  const isSvg = logo?.endsWith('.svg');

  useEffect(() => {
    if (isSvg) {
      fetch(logo)
        .then((response) => response.text())
        .then((data) => setSvgContent(data))
        .catch(() => setIsError(false));
    }
  }, [logo, isSvg]);

  const Component = link ? LocalizedLink : Box;

  return (
    <Component
      className={clsx(
        isOpen && styles.isOpen,
        styles.blockItem,
        isActive && styles.blockItemActive
      )}
      onClick={onClick}
      to={link}
    >
      <Box className={styles.categoryImgWrapper}>
        {isSvg && svgContent && !isError ? (
          <div
            className={styles.blockImage}
            dangerouslySetInnerHTML={{ __html: svgContent }}
          />
        ) : (
          <img className={styles.categoryImg} alt={label} src={logo} />
        )}
      </Box>
      <AText breed="B" size="m" className={styles.blockItemTitle}>
        {label}
      </AText>
    </Component>
  );
};
