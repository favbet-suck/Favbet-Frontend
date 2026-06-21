import { get } from 'lodash-es';
import { useSiteSettings } from '@namespace/cms';

type UserSettings = {
  availableCoefType?: string[];
  lineViewType?: string;
  isShowFullNameInUserMenu?: boolean;
  showTimeZoneSelector?: boolean;
  showLineSettings?: boolean;
  isShowLanguageUserSettings?: boolean;
  showCoefSwitcher?: boolean;
  showSettings?: boolean;
  enableSecretQuestionMissingCheck?: boolean;
  bTag?: {
    affiliateId?: string;
    zoneId?: string;
  };
};

// TODO 1) change to selector 2) move to CMS package 3) rename to "useCmsUserSettings" as we already have a selector "useUserSettings" in user module
export const useUserSettings = (): UserSettings => {
  const { otherSettings } = useSiteSettings();

  return get(otherSettings, 'userSettings', {});
};
