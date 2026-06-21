import { useComponentConfig, useOtherSettings } from '@namespace/cms';

type ConfigType = {
  showWagerSlotsCategory?: boolean;
};

// need this solution till showWagerSlotsCategory is implemented in CMS
export const useGetShowWagerSlotsCategory = () => {
  const componentConfig: ConfigType = useComponentConfig();
  const otherSettings: ConfigType = useOtherSettings();

  if (componentConfig.showWagerSlotsCategory !== undefined) {
    return componentConfig.showWagerSlotsCategory;
  }

  return otherSettings.showWagerSlotsCategory;
};
