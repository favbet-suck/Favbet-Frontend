import { useOtherSettings } from '../../storeSettings/selectors/otherSettings';
import { Amplitude } from '../../storeSettings/types';
import { useSiteSettings } from '../useSiteSettings';

const isUsePlex = import.meta.env.IS_USE_PLEX_API_GENERAL?.split(',').includes(
  'siteSettings'
);

export const useAmplitudeSettings = (): Amplitude => {
  const { amplitude: otherSettingsAmplitude, isPlexAmplitudeEnabled = false } =
    useOtherSettings();
  const { amplitude: siteSettingsAmplitude } = useSiteSettings();

  return isUsePlex && isPlexAmplitudeEnabled
    ? siteSettingsAmplitude
    : otherSettingsAmplitude;
};
