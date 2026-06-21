import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { LocalizedNavLink } from '@namespace/i18n';
import { IconFromCms } from '@namespace/navigation-menu';
import { TOURNAMENTS_LIVE_TAG_ID } from '../../../../../../constants';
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
        {tagId && (
          <Box margin="0 s 0 0 " className={styles.icon}>
            <IconFromCms
              icon={`/minio/navigationmenu/header/${tagId}.svg`}
              alt={title}
            />
          </Box>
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
