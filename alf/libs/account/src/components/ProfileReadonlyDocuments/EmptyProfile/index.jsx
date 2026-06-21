import clsx from 'clsx';
import { AText, Link } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import TextNotification from '../../../common/DocumentStatusInformation/TextNotification';

import styles from './index.module.css';

const EmptyProfile = ({ classNames = {} }) => {
  const { t } = useI18n();
  const { profilePage } = useGeneralRoutes();
  const { notificationWrapper = '', link = '' } = classNames;
  return (
    <TextNotification
      className={clsx(notificationWrapper, styles.notification)}
    >
      <AText data-role="empty-profile-text" color="po_txt_color_1" size="m">
        {t('personalOffice.documents.shortRegistration.infoPart1')}
      </AText>
      <Link
        data-role="empty-profile-link"
        Component={LocalizedLink}
        to={profilePage}
        className={clsx(styles.link, link)}
      >
        {t('personalOffice.documents.shortRegistration.link')}
      </Link>
    </TextNotification>
  );
};

export default EmptyProfile;
