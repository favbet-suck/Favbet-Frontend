import { z } from 'zod';
import { DeviceInfoOptions } from '@namespace/device';
import {
  bodyShema,
  saveUserResponseDataShema,
  saveUserResponseErrorShema,
  saveUserResponseShema
} from './schemas';

type CaptchaHeaderKeys =
  | 'X-Captcha-Action'
  | 'X-Captcha-Token'
  | 'X-Captcha-Type';

type ReCaptchaDataType = {
  headers: Record<CaptchaHeaderKeys, string>;
  mode: string;
};

export type SaveUserParams = {
  email?: string;
  password: string;
  country: string;
  firstName: string;
  lastName: string;
  middleName?: string;
  birthdate: string;
  gender: string;
  phone?: {
    code: string;
    isoCode: string;
    number: string;
  };
  secretQuestion: string;
  secretQuestionAnswer: string;
  confirmAge: boolean;
  promo?: string;
  pin?: string;
  pinType?: string;
  city?: string;
  zip?: string;
  address?: string;
  language: string;
  clubUser?: number;
  iban?: string;
  username?: string;
  citizenship?: string;
  documentCountry?: string;
  documentDate?: string;
  documentNumber?: string;
  documentPlace?: string;
  document?: string;
  politicalStatus?: boolean;
  customInputName?: string;
  sourceOfTheAssets?: string;
  politicalDuty?: string;
  politicallyExposed?: string;
  currency?: string;
  receiveNotifications: boolean;
  pepData?: object;
  affiliateParams?: Record<string | number | symbol, unknown> | undefined;
  welcomePackId?: string;
  reCaptchaData?: ReCaptchaDataType;
  agreement_receive_notifications?: string;
  optionalWalletCurrency?: string;
  optionalBettingCurrency?: string;
  options?: DeviceInfoOptions;
};
export type Body = z.infer<typeof bodyShema>;
export type SaveUserResponse = z.infer<typeof saveUserResponseShema>;
export type SaveUserData = z.infer<typeof saveUserResponseDataShema>;
export type SaveUserResponseError = z.infer<typeof saveUserResponseErrorShema>;
