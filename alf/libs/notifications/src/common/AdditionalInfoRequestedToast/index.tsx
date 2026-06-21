import { useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useUserOptions, useUserStore } from '@namespace/user/src/store';
import VerificationStatusNotification, {
  MobileMessage
} from '../VerificationStatusNotification';
import { DesktopMessage } from './DesktopMessage/connector';

type NotVerifiedUserToastProps = {
  onClose: () => void;
};

const AdditionalInfoRequestedToast = ({
  onClose
}: NotVerifiedUserToastProps) => {
  const { t } = useI18n();
  const generalRoutes = useGeneralRoutes();
  const currentRoute = generalRoutes.profileDocuments;

  const email = useUserStore('email');
  const {
    additionalInfoRequested = [],
    additionalInfoRequestedNoEmail = false
  } = useUserOptions([
    'additionalInfoRequested',
    'additionalInfoRequestedNoEmail'
  ]);

  const isInfoReq = additionalInfoRequested.length;

  const primaryTextNoList = t(
    additionalInfoRequestedNoEmail
      ? 'web.personaloffice.additionaldocs.toast.manual.noemail'
      : 'web.personaloffice.additionaldocs.toast.manual',
    [email]
  );
  const primaryText = isInfoReq
    ? t('web.personaloffice.additionaldocs.toast.info')
    : primaryTextNoList;

  const linkText = isInfoReq
    ? t('web.personaloffice.additionaldocs.toast.profilelink')
    : '';

  const message = (
    <DesktopMessage
      onClose={onClose}
      actionText={linkText}
      link={currentRoute}
      primaryText={primaryText}
    />
  );

  const mobileMessage = (
    <MobileMessage
      onClose={onClose}
      linkText={linkText}
      submitText={t('unverifiedUser.notification.button')}
      link={currentRoute}
      primaryText={primaryText}
    />
  );

  return (
    <VerificationStatusNotification
      onClose={onClose}
      message={message}
      mobileMessage={mobileMessage}
      data-role="not-verified-user-notification"
    />
  );
};

export default AdditionalInfoRequestedToast;
