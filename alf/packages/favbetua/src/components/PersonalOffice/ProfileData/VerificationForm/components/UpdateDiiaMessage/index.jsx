import { useMemo } from 'react';
import { AText, Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { LocalizedLink, useI18n } from '@namespace/i18n';

export const UpdateDiiaMessage = ({ verificationMethods }) => {
  const { updateDiiaMessage } = useOtherSettings();
  const { isIOS } = useDeviceStore();
  const { t } = useI18n();

  const { isEnabled, androidUrl, iosUrl } = updateDiiaMessage ?? {};

  const url = useMemo(
    () => (isIOS ? iosUrl : androidUrl),
    [androidUrl, iosUrl, isIOS]
  );

  const isDiiaMethodAvailable = useMemo(
    () => verificationMethods.some(({ value }) => value === 'diia'),
    [verificationMethods]
  );

  if (!isEnabled || !isDiiaMethodAvailable) {
    return null;
  }

  return (
    <Box bottom="s">
      <AText color="po_txt_color_3">
        <AText size="s">
          {t('web.documents.verification.notifications.updateversion1')}
        </AText>
        <LocalizedLink target="_blank" to={url}>
          <AText size="s" breed="B" decoration="underline">
            {t('web.documents.verification.notifications.link')}
          </AText>
        </LocalizedLink>
        <AText size="s">
          {t('web.documents.verification.notifications.updateversion2')}
        </AText>
      </AText>
    </Box>
  );
};
