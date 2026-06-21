import { useEffect, useMemo, useState } from 'react';
import { matchPath } from 'react-router';
import { AText, Box } from '@alf/uikit';
import { useGetNavItemAction } from '@namespace/common';
import { useI18n, useLocation } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useHistory, useSearchParams } from '@namespace/router';
import { LeftMenuItemType } from '../types';
import { SecondMenuItem } from './SecondMenuItem';

import styles from './index.module.css';

export const MenuItem = ({
  action,
  image,
  imageActive,
  title,
  highlightOnPages,
  bottomIcon,
  secondMenuItems
}: LeftMenuItemType) => {
  const { push } = useHistory();
  const { pathname } = useLocation();
  const { t } = useI18n();
  const isActionLink = action.startsWith('action:');
  const { link: itemLink, handleClick } = useGetNavItemAction({
    isActionLink,
    link: action
  });
  const [isSecondMenuOpen, setIsSecondMenuOpen] = useState(false);
  const { sFrame: smarticoFrame } = useSearchParams();

  const onClick = () => {
    if (isActionLink) {
      if (action === 'action:openMenu') {
        return setIsSecondMenuOpen(!isSecondMenuOpen);
      }
    }

    if (handleClick) {
      handleClick();
    }

    return push(itemLink);
  };

  const isActiveItem = useMemo(() => {
    const isSmarticoActive = Boolean(smarticoFrame);

    if (isSmarticoActive) {
      return highlightOnPages.includes(smarticoFrame);
    }

    return highlightOnPages.some((path) =>
      matchPath({ path, end: true }, pathname)
    );
  }, [highlightOnPages, pathname, smarticoFrame]);

  useEffect(() => {
    setIsSecondMenuOpen(false);
  }, [pathname, smarticoFrame]);

  return (
    <>
      <Box
        gap="s"
        align="center"
        justify="center"
        className={styles.itemContainer}
        onClick={onClick}
        direction="column"
      >
        <Box direction="column" align="center" justify="center" gap="s">
          <img
            src={isActiveItem ? imageActive : image}
            className={styles.itemImg}
            alt=""
          />
          <Box direction="row" justify="center" align="center">
            <AText
              className={styles.title}
              color={isActiveItem ? 'header_active_txt' : 'header_txt_2'}
              breed="BU"
              size="xs"
            >
              {t(title)}
            </AText>
          </Box>
          {bottomIcon && (
            <Icon className={styles.bottomIcon} name={bottomIcon} />
          )}
        </Box>
      </Box>
      {secondMenuItems?.length && isSecondMenuOpen && (
        <Box direction="column" className={styles.secondMenuWrapper} gap="s">
          {secondMenuItems.map((item) => (
            <SecondMenuItem key={item.title} {...item} />
          ))}
        </Box>
      )}
    </>
  );
};
