/* eslint-disable vars-on-top */
import type { JSX } from 'react';
import { RenderHookResult } from '@testing-library/react';
import { Redis } from 'ioredis';
import { ABTests, FETests } from '@namespace/ab-test/src/store/types';
import {
  AmplitudeAttributes,
  AutocaptureOptions
} from '@namespace/analytics/src/hooks/types';
import {
  ActionAttributes,
  GtmParams
} from '@namespace/analytics/src/utils/types';
import {
  AuthCallback,
  AuthCallbackOptions
} from '@namespace/auth/src/components/TelegramLogin/types';
import { Device } from '@namespace/device/src/types';
import { StoreName } from '@namespace/helpers-store/src/constants';
import { ActualSiteSettings, FakeRedis } from '@namespace/ssr';

export {};
declare global {
  type FreshChatUserProperties = {
    cf_vip?: boolean;
    cf_account_id?: string | number | null;
    phone?: string;
    cf_vip_group?: string;
  };

  type FreshChatWidgetConfig = {
    fullscreen?: boolean;
    headerProperty?: {
      hideChatButton: boolean;
    };
  };

  type FreshChatWidgetEvent = {
    status?: number;
    data?: {
      restoreId?: string;
    };
  };

  type FreshChatWidget = {
    init: (options: { token: string; host: string }) => void;
    setConfig: (config: FreshChatWidgetConfig) => void;
    open: () => void;
    on: (
      event: string,
      handler: (response?: FreshChatWidgetEvent) => void
    ) => void;
    off: (event: string) => void;
    isInitialized: () => boolean;
    close: () => void;
    setExternalId: (externalId?: string) => void;
    user: {
      setFirstName: (name?: string) => void;
      setEmail: (email?: string) => void;
      setLocale: (locale?: string) => void;
      setProperties: (properties: FreshChatUserProperties) => void;
      isExists: () => Promise<{ data: boolean }>;
      clear: () => void;
    };
  };

  type FreshChatWidgetMessengerConfig = {
    host?: string;
    token?: string;
    config?: FreshChatWidgetConfig;
  };

  type FreshChatSettings = {
    onInit: () => void;
  };

  type WebimChatApi = {
    chat: {
      start: () => void;
    };
  };

  type WebimConfig = {
    accountName: string;
    domain: string;
    location: string;
    api?: WebimChatApi;
  };

  // eslint-disable-next-line camelcase
  var webim_visitor: Record<string, unknown> | undefined;

  type ZendeskMessengerType = 'webWidget' | 'messenger';

  type ZendeskAPI = {
    (
      messengerType: ZendeskMessengerType | `${ZendeskMessengerType}:on`,
      action: string,
      ...args: unknown[]
    ): void;
    setLocale?: (locale: string) => void;
  };

  type ZendeskSettings = {
    webWidget?: {
      chat?: {
        connectOnPageLoad?: boolean;
      };
      authenticate?: {
        chat?: {
          jwtFn?: (callback: (jwt?: string | null) => void) => void;
        };
      };
    };
  };

  type SenderWidget = {
    isReady: () => boolean;
    showWidget: () => void;
    restart: (options: {
      companyId?: string;
      lang: string;
      auth: string | null;
    }) => void;
  };
  var SSR_ENABLED: boolean;
  var MAX_CACHE_DIFF_MILLISECONDS: number;
  var VALID_CACHE_DIFF_MILLISECONDS: number;
  var IS_LOCALHOST: boolean;
  var SSR_REDIS_KEY_PREFIX: string;
  var REDIS: Redis | FakeRedis;
  var ACTUAL_SITE_SETTINGS: ActualSiteSettings;
  var ACTUAL_PROMOTIONS_IDS: string[] | null;
  var CPU_USAGE_PERCENTAGE: number;
  var ACTUAL_TRANSLATIONS: Record<string, string | null>;
  var VALID_CACHE_DIFF_MILLISECONDS_ON_ERROR: number;

  namespace NodeJS {
    interface Process {
      _getActiveHandles(): unknown[];

      _getActiveRequests(): unknown[];
    }
  }

  interface Window {
    Telegram: {
      Login: {
        auth: (options: AuthCallbackOptions, callback: AuthCallback) => void;
      };
      WebApp: {
        initData: string;
        ready: () => void;
        expand: () => void;
        enableClosingConfirmation: () => void;
        setHeaderColor?: (backgroundColor: string, textColor?: string) => void;
        onEvent: (
          event: 'settingsButtonClicked' | 'backButtonClicked',
          callback: () => void
        ) => void;
        BackButton?: {
          show?: () => void;
          setParams?: (params: { text_color?: string }) => void;
        };
        SettingsButton?: {
          show?: () => void;
          setParams?: (params: { text_color?: string }) => void;
        };
        CloseButton?: {
          setParams?: (params: { text_color?: string }) => void;
        };
      };
    };
    avvpl: {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      setupPlayer: new (config: any) => any;
    };

    isAutomationTestRun: boolean;
    analyticsInTemplateDisabled: boolean;

    CookieConsent?: {
      consent?: {
        preferences?: boolean;
        statistics?: boolean;
      };
    };

    Cookiebot?: {
      consentUTC?: string;
      consentID?: string;
      renew?: () => void;
    };

    showCookieManagement?: () => void;

    initialStoresState: Record<StoreName | number | symbol, unknown>;
    translations: Record<StoreName | number | symbol, unknown>;

    pagesBatch?: {
      configs: Record<string, unknown>;
    };
    siteSettings?: Record<string, unknown>;

    fingerprintjsEnabled: boolean;
    IS_SSR: boolean;
    ssrDataLoaded: boolean;
    amplitude?: {
      init: (
        apiKey: string,
        options: {
          autocapture: AutocaptureOptions;
          identityStorage: string;
        }
      ) => void;
      setUserId: (userId: string | number) => void;
      identify: (identifyEvent: object) => void;
      Identify: new () => {
        set: (key: string, value: string | number | string[]) => void;
      };
      track: (
        eventName: string,
        attributes?: AmplitudeAttributes
      ) => {
        promise: Promise<void>;
      };
    };
    dataLayer?: {
      push(data: { event: string } & ActionAttributes): void;
    };
    dga?: {
      subscribe: (
        casinoId: string,
        tableId: string,
        currency: string,
        delta?: string
      ) => void;
      connect: (wsUri: string, casinoId?: string, tableId?: string) => void;
      onConnect: () => void;
      available: (casinoId: string) => void;
      onMessage: (data: { tableKey: string }) => void;
      websocket: WebSocket;
      disconnect: () => void;
    } | null;
    newrelic?: {
      addPageAction?(actionName: string, attributes: ActionAttributes): void;
      noticeError?(error: unknown, attributes: ActionAttributes): void;
      addRelease?(version: string): void;
      setUserId?(userId: number): void;
    };
    g_user_id: string | number;
    g_user_auth: boolean;
    MSStream?: unknown;
    initialDeviceOptions?: Device;
    gamesStore: unknown;
    gamesState: unknown;
    ApplePaySession?: unknown;
    optimoveSDK?: {
      API: {
        reportEvent: (
          action: string,
          body?: Record<string, unknown>,
          callback?: () => unknown,
          id?: string
        ) => void;
        setUserId: (userId: string) => void;
        setPageVisit?: (
          pathname: string,
          title: string,
          category: string,
          userId?: string
        ) => void;
        Inbox: {
          showInbox: () => void;
        };
      };
    };
    grecaptcha?: {
      enterprise: {
        ready: (callback: () => void) => void;
        render: (
          containerId: string,
          params: {
            sitekey: string;
            action: string;
            callback: (token: string) => void;
          }
        ) => void;
      };
    };
    TAG_VERSION: string;
    PROJECT_NAME: string;
    BUILD_TIME: string;
    AB_TESTS: ABTests;
    FE_TESTS: FETests;
    _smartico?: {
      dp: (deepLink: string) => void;
      on: (event: string, callback: (errCode?: string) => void) => void;
      suspendPopups?: (suspend: boolean) => void;
      suspendInbox?: (suspend: boolean) => void;
      setSkin?: (theme: string) => void;
    };
    _smarticoClosingTime?: number | undefined;
    _smartico_user_id?: string | number;
    _smartico_language?: string;
    _smartico_allow_localhost?: boolean;
    kw_event?: (
      eventName: string,
      payload: number | { title?: string; subtitle?: string }
    ) => void;
    chatShown?: boolean;
    fcWidget?: FreshChatWidget;
    fcSettings?: FreshChatSettings;
    fcWidgetMessengerConfig?: FreshChatWidgetMessengerConfig;
    ShowSupport?: (info?: unknown) => boolean | Promise<void> | void;
    StartWebim?: () => boolean;
    webim?: WebimConfig;
    SenderWidget?: SenderWidget;
    senderCallback?: () => void;
    zE: ZendeskAPI;
    zESettings?: ZendeskSettings;
    __lc?: {
      asyncInit?: boolean;
      license?: string | number;
    };
    LiveChatWidget?: {
      on: (event: string, handler: () => void) => void;
    };
    LC_API?: {
      open_chat_window?: () => void;
    };
  }
  // eslint-disable-next-line no-underscore-dangle
  var _smartico: {
    dp: (deepLink: string) => void;
    on: (event: string, callback: (errCode?: string) => void) => void;
    suspendPopups?: (suspend: boolean) => void;
    suspendInbox?: (suspend: boolean) => void;
    setSkin: (theme: string) => void;
    init: (labelKey: string, config: { brand_key: string }) => void;
  };

  function mockComponent(
    componentName: string
  ): (props: unknown) => JSX.Element;

  function getReturnPath(): void;
  function gtag(action: string, eventName: string, params: GtmParams): void;

  interface ProviderConfig<T = unknown> {
    providerComponent: React.ComponentType<{ value: T }>;
    value: T;
  }
  function renderHookWithProps<T>(props: {
    providers?: React.ComponentType | ProviderConfig[];
    getHook: () => T;
  }): RenderHookResult<T, unknown>;
}
