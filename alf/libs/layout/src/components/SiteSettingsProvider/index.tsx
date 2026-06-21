import { ReactNode } from 'react';
import { SiteSettingsContext, useSettingsStore } from '@namespace/cms';

export const SiteSettingsProvider = ({ children }: { children: ReactNode }) => {
  const settings = useSettingsStore();

  return (
    <SiteSettingsContext.Provider value={[settings]}>
      {children}
    </SiteSettingsContext.Provider>
  );
};
