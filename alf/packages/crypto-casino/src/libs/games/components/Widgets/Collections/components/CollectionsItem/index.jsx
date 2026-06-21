import clsx from 'clsx';
import { AText, LazyLoadImage } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useGetLobbyPageUrl } from '@namespace/games';
import { LocalizedLink, useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const CollectionsItem = ({
  casinoType,
  onClose,
  collectionCategoryId,
  title,
  logo,
  isActive
}) => {
  const { t } = useI18n();
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const categoryLink = `${lobbyPageUrl}/${collectionCategoryId}`;

  const onCardClick = () => {
    logAction(LOG_ACTIONS.OPEN_COLLECTION_CLICK, {
      collectionName: collectionCategoryId
    });
    onClose?.();
  };

  return (
    <LocalizedLink
      to={categoryLink}
      className={clsx([styles.wrapper, isActive && styles.wrapperSelected])}
      onClick={onCardClick}
    >
      <AText breed="BU" size="m" color="txt_color_1" className={styles.text}>
        {t(title)}
      </AText>
      <LazyLoadImage
        alt={collectionCategoryId}
        src={logo}
        className={styles.image}
      />
    </LocalizedLink>
  );
};
