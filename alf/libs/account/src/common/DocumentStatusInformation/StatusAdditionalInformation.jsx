import { AText } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';
import TextNotification from './TextNotification';

const StatusAdditionalInformation = () => {
  const { t } = useI18n();
  const email = useUserStore('email');

  return (
    <TextNotification>
      <AText size="m" color="po_txt_color_1" breed="B">
        {t(`profileDocuments.information.additionalInformation`, [email])}
      </AText>
    </TextNotification>
  );
};

export default StatusAdditionalInformation;
