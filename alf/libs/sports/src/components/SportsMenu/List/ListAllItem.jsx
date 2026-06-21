import { useMemo } from 'react';
import clsx from 'clsx';
import { isNull } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { LocalizedNavLink } from '@namespace/i18n';
import { SportIcon } from '@namespace/icons2';
import { MODE } from '../../../constants';
import { useGetPathParams } from '../../../hooks/useGetPathParams';
import { useSportsEventCount } from '../../../store';

import styles from './index.module.css';

export const ListAllItem = ({
  title,
  route,
  isActive = null,
  serviceIds = [],
  sportId,
  classNames = {},
  withIcons = false,
  onClick,
  'data-role': dataRole
}) => {
  const {
    itemClass = '',
    activeClass = '',
    itemRow = '',
    text = '',
    counter = '',
    sportIcon = ''
  } = classNames;
  const counterStyle = counter || styles.count;
  const { activeSport } = useGetPathParams(MODE.IN_PLAY);
  const isActiveSport = useMemo(() => {
    if (!isNull(isActive)) {
      return isActive;
    }
    return activeSport || {};
  }, [isActive, activeSport]);
  const allServiceIds = useMemo(
    () => [MODE.IN_PLAY, ...serviceIds],
    [serviceIds]
  );

  const allCount = useSportsEventCount(allServiceIds, sportId);

  return (
    <LocalizedNavLink
      to={route}
      className={clsx(styles.item, itemClass, itemRow)}
      activeClassName={isActiveSport ? `${styles.active} ${activeClass}` : ''}
      onClick={onClick}
      isActive={() => isActiveSport}
      data-role={dataRole && `${dataRole}-all-item`}
    >
      {withIcons && (
        <SportIcon
          data-role={dataRole && `${dataRole}-all-icon`}
          sportId={sportId}
          className={sportIcon}
          size="s"
        />
      )}
      <Box flexGrow={1} className={styles.nameWrap}>
        <AText breed="B" size="m" className={clsx(text, styles.decorationText)}>
          {title}
        </AText>
      </Box>
      <Box
        data-role={dataRole && `${dataRole}-all-counter`}
        align="center"
        justify="center"
        flexShrink={0}
        className={counterStyle}
      >
        <AText breed="R" size="xs" color="sm_txt_color_1">
          {allCount}
        </AText>
      </Box>
    </LocalizedNavLink>
  );
};
