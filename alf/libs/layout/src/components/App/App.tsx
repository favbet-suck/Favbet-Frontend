import '@namespace/common'; // !!!don't touch it fix loop deps

import { ComponentType, ReactNode } from 'react';
import { createHead, UnheadProvider } from '@unhead/react/client';
import type { SiteSettingsRaw } from '@namespace/cms/src/storeSettings';
import type { ActiveColorScheme } from '@namespace/themes';
import CSSContainer from '../CSSContainer';
import { ComponentProviders } from './ComponentProviders';
import { Content } from './Content';

type AppProps = {
  children: ReactNode;
  providersMap?: Record<string, ComponentType<{ children: ReactNode }>>;
  FALLBACK_SITE_SETTINGS: SiteSettingsRaw;
  CSS_THEME: string;
  DEFAULT_COLOR_SCHEME?: ActiveColorScheme;
  AVAILABLE_COLOR_SCHEMES?: ActiveColorScheme[];
  className?: string;
  isDevEnvironment?: boolean;
};

const head = createHead();

export const App = ({
  children,
  providersMap = {},
  FALLBACK_SITE_SETTINGS,
  CSS_THEME,
  DEFAULT_COLOR_SCHEME,
  AVAILABLE_COLOR_SCHEMES,
  className,
  isDevEnvironment = false
}: AppProps) => (
  <UnheadProvider head={head}>
    <ComponentProviders providersMap={providersMap}>
      <Content
        FALLBACK_SITE_SETTINGS={FALLBACK_SITE_SETTINGS}
        isDevEnvironment={isDevEnvironment}
      >
        <CSSContainer
          CSS_THEME={CSS_THEME}
          DEFAULT_COLOR_SCHEME={DEFAULT_COLOR_SCHEME}
          AVAILABLE_COLOR_SCHEMES={AVAILABLE_COLOR_SCHEMES}
          className={className}
        >
          <>{children}</>
        </CSSContainer>
      </Content>
    </ComponentProviders>
  </UnheadProvider>
);
