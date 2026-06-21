import { z } from 'zod';
import {
  AmplitudeSchema,
  GameServiceConfigSchema,
  OtherSettingsSchema
} from '../schema';
import { CasinoConfigSchema } from '../schema/otherSettings/casinoSettings';
import { ProviderIdToAdditionalParamsMapSchema } from '../schema/otherSettings/providersLiveDataConfig';

export type Amplitude = z.infer<typeof AmplitudeSchema>;

export type CasinoConfig = z.infer<typeof CasinoConfigSchema>;

export type ProviderIdToAdditionalParamsMap = z.infer<
  typeof ProviderIdToAdditionalParamsMapSchema
>;

export type GameServiceConfig = z.infer<typeof GameServiceConfigSchema>;

type OtherSettingsFromSchema = z.infer<typeof OtherSettingsSchema>;

export type ValidPagesForHydration = string[];

export type OtherSettings = OtherSettingsFromSchema & {
  validPagesForHydration?: ValidPagesForHydration;
  isReplaceRuBrowserLanguage?: boolean;
  hiddenLanguageInUrl?: string;
  webimGuestMode?: boolean;
} & {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any; // TODO full schema
};
