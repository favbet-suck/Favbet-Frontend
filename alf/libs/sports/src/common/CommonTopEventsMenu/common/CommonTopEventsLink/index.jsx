import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { LocalizedNavLink } from '@namespace/i18n';

import styles from './index.module.css';

export const CommonTopEventsLink = ({
  growsMap,
  growIndex,
  isShowImages,
  classNames = {},
  icon,
  presetId,
  translation,
  link,
  onClick
}) => {
  const {
    eventClass = '',
    titleClass = '',
    iconClass = '',
    iconImageClass = ''
  } = classNames;

  const handleClick = () => {
    logAction(LOG_ACTIONS.TOP_EVENTS, {
      ItemId: presetId,
      ItemName: translation
    });

    if (onClick) {
      onClick();
    }
  };

  return (
    <LocalizedNavLink
      onClick={handleClick}
      key={presetId}
      className={clsx(
        styles.eventContainer,
        styles[`grow${growsMap[growIndex]}`]
      )}
      activeClassName={styles.active}
      to={link}
      data-role={`top-event-${presetId}`}
    >
      <Box
        align="center"
        className={clsx(styles.event, eventClass)}
        data-role={`top-event-${presetId}`}
      >
        {isShowImages && (
          <i className={clsx(styles.icon, iconClass)}>
            <img
              className={clsx(styles.iconImage, iconImageClass)}
              src={icon}
              alt="icon"
            />
          </i>
        )}
        <AText
          breed="B"
          className={clsx(styles.title, styles.decorationText, titleClass)}
        >
          {translation}
        </AText>
      </Box>
    </LocalizedNavLink>
  );
};
