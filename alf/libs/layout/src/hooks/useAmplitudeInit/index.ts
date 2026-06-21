import { useStatuses } from '@namespace/account';
import { useAmplitude } from '@namespace/analytics';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { parseBTagParam } from '@namespace/user';
import { useUserStore } from '@namespace/user/src/store';

export const useAmplitudeInit = () => {
  const userData = useUserStore([
    'title',
    'vipStatus',
    'dateOfBirth',
    'id',
    'bTag'
  ]);

  const { isMobile } = useDeviceStore();

  const { isNotVerified } = useStatuses();
  const { f } = useI18n();

  useAmplitude(userData, isNotVerified, f, isMobile, parseBTagParam);
};
