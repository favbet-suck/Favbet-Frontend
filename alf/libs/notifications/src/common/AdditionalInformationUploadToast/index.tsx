import { Box } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { useThemeComponents } from '@namespace/themes';
import VerificationStatusNotification, {
  MobileMessage
} from '../VerificationStatusNotification';

import styles from './index.module.css';

type AdditionalInformationUploadToastProps = {
  onClose: () => void;
};

const AdditionalInformationUploadToast = ({
  onClose
}: AdditionalInformationUploadToastProps) => {
  const { t } = useI18n();
  const { profileDocuments } = useGeneralRoutes();
  const { DocumentVerificationNotification } = useThemeComponents();

  const primaryText = t(
    'web.notification.verification.additionalDocsNotOther.info'
  );
  const linkText = t(
    'web.notification.verification.additionalDocsNotOther.link'
  );
  const message = (
    <Box direction="column" align="center" justify="center">
      <span>
        {primaryText}

        <LocalizedLink className={styles.link} to={profileDocuments}>
          {linkText}
        </LocalizedLink>
      </span>
    </Box>
  );

  const mobileMessage = (
    <MobileMessage
      submitText={t('additionalInformationUpload.notification.button')}
      link={profileDocuments}
      primaryText={primaryText}
      linkText={linkText}
    />
  );

  if (DocumentVerificationNotification) {
    return <DocumentVerificationNotification onClose={onClose} />;
  }

  return (
    <VerificationStatusNotification
      onClose={onClose}
      message={message}
      mobileMessage={mobileMessage}
    />
  );
};

export default AdditionalInformationUploadToast;
