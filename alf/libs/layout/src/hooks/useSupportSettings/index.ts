import { useContext } from 'react';
import { SiteSettingsContext } from '@namespace/cms';

type MobileSupportPage = {
  path: string;
  query: Record<string, string>;
};

type SupportSettings = {
  isFixedChatButton: boolean;
  mobileSupportPages: MobileSupportPage[];
};

export const useSupportSettings = () => {
  const [settings] = useContext<
    [
      {
        supportSettings: SupportSettings;
      }
    ]
  >(SiteSettingsContext);

  const { supportSettings } = settings || {};

  return supportSettings || {};
};
