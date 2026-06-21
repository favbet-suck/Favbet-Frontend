import type { FormFactor } from '../types';

type FormFactorsMap = {
  [key: string]: FormFactor;
};

export const MOBILE_DEVICES: RegExp =
  /(iP(hone|od)|Android(?!.*SM-T720)|webOS|Opera M(obi|ini))/i;

export const TABLET_DEVICES: RegExp =
  /(SM-T720|tablet|ipad)|(android(?!.*mobile))/i;

export const FORM_FACTORS_MAP: FormFactorsMap = {
  MOBILE: 'mobile',
  TABLET: 'tablet',
  DESKTOP: 'desktop'
} as const;

export const LANDSCAPE: string = 'landscape';
export const PORTRAIT: string = 'portrait';
