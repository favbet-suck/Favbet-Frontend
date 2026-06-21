/* eslint-disable @typescript-eslint/no-explicit-any */
import type { CmsEntity } from './cmsEntity';

type AffiliateLink = {
  parameter: string;
  cookieName: string;
};

type LangLocaleMap = {
  lang: string;
  locales: string[];
};

export type SiteConfig = CmsEntity & {
  affiliateCookieLifeTime: number;
  affiliateLink: AffiliateLink[];
  androidLink: string;
  bulletDepositAnalytics?: boolean;
  bulletUrl: string;
  cashdesks: { desktop: number; mobile: number };
  countries: string[];
  currencies: string[];
  defaultCountry: string;
  defaultCurrency: string;
  defaultJackpotCurrency: string;
  defaultLanguage: string;
  expirationTime: number;
  favicon: string;
  googleAnalyticsUrl: string;
  imagesOptimisation: any[];
  iosLink: string;
  languages: string[];
  locales: LangLocaleMap[];
  logoSmall: string;
  logoSmallScreenSize: number;
  logoSmallSecondary: string;
  mobileAppScheme: string;
  partnerId: number;
  prerenderLang: string;
  rootDomain: string;
  siteLogo: string;
  siteLogoSecondary: string;
  siteName: string;
  socketUrl: string;
  support404page: boolean;
  supportChatName: string;
  timeZone: string;
  useBrowserLanguage: boolean;
};
