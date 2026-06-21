import type { FC } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { loadableReady } from '@loadable/component';
import {
  type BaseStore,
  type PartnerConfig,
  type StoreName,
  stores
} from '@namespace/helpers-store';

interface AppWrapperProps {
  initialPageConfig?: Record<string, unknown>;
}

type StoreEntries = [StoreName, BaseStore<unknown>][];

// FLOW::HYDRATION
// init stores with data loaded from ssr since these stores are created before data is loaded
const initZustandStoresFromSsr = (partnerConfig: PartnerConfig = {}) => {
  const storeEntries = Object.entries(stores) as StoreEntries;

  for (const [storeName, store] of storeEntries) {
    const ssrState =
      window.initialStoresState?.[storeName] ??
      window.translations?.[storeName];

    store.initialize?.(partnerConfig, ssrState);

    if (!store.isSsrInitializer) {
      store.setInitialState(ssrState);
    }
  }
};

// FLOW::CLIENT
const initZustandStores = (partnerConfig: PartnerConfig = {}) => {
  for (const store of Object.values(stores)) {
    // we don't bother splitting props for each store - their `init` functions MUST figure it out
    store.initialize?.(partnerConfig);
  }
};

const container = document.getElementById('root') as HTMLElement;

export const loadApp = (
  AppWrapper: FC<AppWrapperProps>,
  partnerConfig?: PartnerConfig
) => {
  if (process.env.NODE_ENV === 'development') {
    console.log(
      'Dev Server Proxy > HTTP:',
      import.meta.env.PROXY_TARGET,
      'WS:',
      import.meta.env.PROXY_TARGET_SOCKET
    );
  }

  const startReact = () => {
    initZustandStores(partnerConfig);

    const root = createRoot(container);

    root.render(<AppWrapper initialPageConfig={window.pagesBatch?.configs} />);
  };

  const startHydrateReact = () => {
    initZustandStoresFromSsr(partnerConfig);

    loadableReady(() => {
      hydrateRoot(
        container,
        <AppWrapper initialPageConfig={window.pagesBatch?.configs} />
      );
    });
  };

  if (window.IS_SSR) {
    const scriptElement = document.getElementById('ssr-page-data');

    if (window.ssrDataLoaded && window.initialStoresState) {
      startHydrateReact();
    } else if (!window.ssrDataLoaded && scriptElement) {
      scriptElement.onload = () => {
        startHydrateReact();
      };
      scriptElement.onerror = () => {
        startReact();
      };
    } else {
      startReact();
    }
  } else {
    startReact();
  }
};
