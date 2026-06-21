import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { LocalizedNavLink } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import {
  MENU_ICON_BY_TAG_ID,
  TOURNAMENTS_LIVE_TAG_ID
} from '../../../../../../constants';
import { TournamentsLiveTag } from '../../../../../common/TournamentsLiveTag';

import styles from './index.module.css';

const Item = ({
  title = '',
  link = '',
  className = '',
  isActive,
  linkClass,
  activeLinkClass,
  handleClick,
  useAnimation,
  useBackground,
  tagId,
  tag
}) => {
  return (
    <Box
      className={clsx([className, styles.linkContainer])}
      data-role={`nav-item ${link}`}
    >
      <LocalizedNavLink
        isActive={isActive}
        to={link}
        className={clsx([
          styles.link,
          linkClass,
          useAnimation && styles.animationButtonBorder
        ])}
        activeClassName={clsx([
          useBackground ? styles.activeNewButton : styles.active,
          activeLinkClass
        ])}
        onClick={handleClick}
      >
        {MENU_ICON_BY_TAG_ID[tagId] && (
          <Icon
            name={MENU_ICON_BY_TAG_ID[tagId]}
            size="l"
            className={styles.icon}
          />
        )}
        <Box padding="s 0">
          <Box align="center">
            <AText breed="B" size="m" className={styles.title}>
              {title}
            </AText>
          </Box>
        </Box>
        {tagId === TOURNAMENTS_LIVE_TAG_ID && (
          <Box margin="0 0 0 xs">
            <TournamentsLiveTag title={tag} />
          </Box>
        )}
      </LocalizedNavLink>
    </Box>
  );
};

export default Item;
