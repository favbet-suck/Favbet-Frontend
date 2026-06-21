import { AText } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import TextNotification from './TextNotification';

const StatusVerified = () => {
  const { t } = useI18n();

  return (
    <TextNotification>
      <AText size="m" color="po_txt_color_1">
        {t(`profileDocuments.information.verified_1`)}
      </AText>
    </TextNotification>
  );
};

export default StatusVerified;
