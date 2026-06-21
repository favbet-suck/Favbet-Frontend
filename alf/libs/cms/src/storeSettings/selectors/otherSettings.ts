import { useSettingsStore } from '../store';
import type { OtherSettings } from '../types';

const def = {} as OtherSettings;

// note: we don't use actual selectors because settings don't change in runtime (except init) so adding a selector will add unnecessary load and this is used a lot.
export const useOtherSettings = () => useSettingsStore().otherSettings ?? def;

export const useResponsibleGamblingV2 = () => {
  const { uaRegulation = {} } = useOtherSettings();
  const { limits_v2: limitsV2 = {} } = uaRegulation;
  const { enabled: isResponsibleGamblingV2 = false } = limitsV2;

  return { isResponsibleGamblingV2 };
};
