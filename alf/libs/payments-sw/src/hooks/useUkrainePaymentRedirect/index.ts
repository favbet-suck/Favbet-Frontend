import { get } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';
import { useUserSegmentsIncludes } from '@namespace/segments';

type UaPaymentRedirect = {
  disabled?: boolean;
  redirectUrl?: string;
  excludedSegments?: string[];
  segments?: string[];
};

export const useUkrainePaymentRedirect = () => {
  const otherSettings = useOtherSettings();
  const {
    disabled = true,
    redirectUrl = '/welcome-to-ua',
    excludedSegments = ['vip-cash'],
    segments = ['ukraine-only']
  } = get<UaPaymentRedirect>(otherSettings, 'uaPaymentRedirect', {});

  const isUserSegmentsIncludes = useUserSegmentsIncludes();
  const isNotAllowedUser =
    isUserSegmentsIncludes(segments) &&
    !isUserSegmentsIncludes(excludedSegments);

  if (!disabled && redirectUrl && isNotAllowedUser) {
    return redirectUrl;
  }

  return null;
};
