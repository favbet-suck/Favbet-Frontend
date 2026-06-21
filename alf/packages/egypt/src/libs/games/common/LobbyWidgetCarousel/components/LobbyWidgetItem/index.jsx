import clsx from 'clsx';
import { AText, LazyLoadImage } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

export const LobbyWidgetItem = ({
  showIcons,
  item,
  selectedItem,
  onClose,
  isCollectionPopup = false,
  isCasinoCollections = false
}) => {
  const { t } = useI18n();
  const { title, logo, id, link = '' } = item || {};

  const logData = isCasinoCollections
    ? {
        actionName: LOG_ACTIONS.CASINO_COLLECTIONS,
        attributes: {
          casino_collections: id
        }
      }
    : {
        actionName: LOG_ACTIONS.POPULAR_SPORTS,
        attributes: {
          sport_name: title,
          to: link
        }
      };

  const onCardClick = () => {
    logAction(logData.actionName, logData.attributes);
    onClose?.();
  };

  return (
    <LocalizedLink
      to={link}
      className={clsx(
        styles.wrapper,
        isCollectionPopup && styles.wrapperPopup,
        selectedItem === id && styles.wrapperSelected
      )}
      onClick={onCardClick}
    >
      <AText breed="BU" color="txt_color_1" className={styles.text}>
        {t(title)}
      </AText>
      {showIcons ? (
        <Icon name={logo} size="2xl" className={styles.image} />
      ) : (
        <LazyLoadImage alt={id} src={logo} className={styles.image} />
      )}
    </LocalizedLink>
  );
};
