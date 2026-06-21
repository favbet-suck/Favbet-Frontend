/* eslint-disable @typescript-eslint/no-explicit-any */
import { z } from 'zod';
import type { FormFactor } from '@namespace/device/src/types';
import type { INormalizedSegment, ISegment } from '@namespace/helpers';
import { BaseSiteSettingsSchema, SiteSettingsSchema } from '../schema';
import type { CmsEntity } from './cmsEntity';
import type { OtherSettings } from './otherSettings';
import type { SiteConfig } from './siteConfig';

type BaseSiteSettingsFromSchema = z.infer<typeof BaseSiteSettingsSchema>;
export type SiteSettingsFromSchema = z.infer<typeof SiteSettingsSchema>;

// TODO: Replace with zod schemas gradually.

export type GeneralRoutes = {
  promotions: string;
  promotion: string;
  tournament: string;
  lobby?: string;
} & {
  [key: string]: string;
};

type MenuItem = CmsEntity & {
  icon: string;
  link: string;
  title: string;
};

type Tag = CmsEntity & {
  tagId: string;
  tagIcon?: string;
  tagBackground?: string;
};

type GameType = CmsEntity & {
  type: string;
};

type WelcomePack = CmsEntity & {
  [key: string]: any;
};

type UserSegment = CmsEntity & ISegment;

type CmsComponent = {
  id: string;
  type: string;
};

type PlatformSettings = {
  components: Record<string, CmsComponent>;
  footer: {
    components: string[][];
  };
  header: {
    guestMode: string[][];
    userMode: string[][];
  };
};

type SSR = {
  cookies?: Record<string, string>;
};

export type BaseSiteSettings = BaseSiteSettingsFromSchema & {
  bankMessages: any[];
  bonuses: Record<string, any>;
  bonusesAndJackpotsImages: Record<string, any>;
  componentsMobile: Record<string, any>;
  cookieNotification: Record<string, any>;
  defaultUserNotification: Record<string, any>;
  footerMobile: Record<string, any>;
  gameTags: Tag[];
  gameTypes: GameType[];
  generalRoutes: GeneralRoutes;
  geoLocationLanguages: any[];
  menuTags: Record<string, any>;
  mobileAppBanner: Record<string, any>;
  mobileNavigation: Record<string, any>;
  paymentSchemeMessages: any[];
  paymentServiceMessages: any[];
  payments: Record<string, any>;
  promoTags: Tag[];
  responsibleGambling: Record<string, any>;
  routesAsModalOnly: string[];
  siteConfig: SiteConfig;
  sports: Record<string, any>;
  supportSettings: Record<string, any>;
  userMenu: MenuItem[];
  virtualSports: Record<string, any>;
  welcomePacks: WelcomePack[];
  otherSettings: OtherSettings;
  ssr?: SSR;
};

export type SiteSettingsRaw = BaseSiteSettings & {
  [key in FormFactor]: PlatformSettings;
} & {
  userSegments: UserSegment[];
};

// TODO: in theory, after full schema coverage of SiteSettings this should look just like this: SiteSettings = SiteSettingsFromSchema.
export type SiteSettings = SiteSettingsFromSchema &
  BaseSiteSettings &
  PlatformSettings & {
    isSiteSettingsLoaded?: boolean;
    componentsMobile: PlatformSettings['components'];
    footerMobile: PlatformSettings['footer'];
    userSegments: INormalizedSegment[];
  };
