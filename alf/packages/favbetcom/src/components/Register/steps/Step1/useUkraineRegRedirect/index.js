import { get } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';
import { useUserSegmentsIncludes } from '@namespace/segments';

export const useUkraineRegRedirect = () => {
  const otherSettings = useOtherSettings();
  const {
    disabled = true,
    redirectUrl = '',
    segments = ['ukraine-only']
  } = get(otherSettings, 'uaRegRedirect', {});

  const isUserSegmentsIncludes = useUserSegmentsIncludes();

  if (!disabled && redirectUrl && isUserSegmentsIncludes(segments)) {
    return redirectUrl;
  }

  return false;
};
