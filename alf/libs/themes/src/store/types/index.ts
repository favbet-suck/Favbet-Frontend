import { type JSX, LazyExoticComponent } from 'react';
import {
  COLOR_SCHEME_AUTO,
  COLOR_SCHEME_DARK,
  COLOR_SCHEME_LIGHT
} from '@namespace/helpers';
import { FUNCTION_NAMES, HOOK_NAMES } from '../../constants';

export type ImageConfig = Record<string, unknown>;
export type IconConfig = Record<string, LazyExoticComponent<() => JSX.Element>>;

export type ActiveColorScheme =
  | typeof COLOR_SCHEME_LIGHT
  | typeof COLOR_SCHEME_AUTO
  | typeof COLOR_SCHEME_DARK;

export interface ColorScheme {
  selectedColorMode: typeof COLOR_SCHEME_DARK | typeof COLOR_SCHEME_LIGHT;
  activeTheme?: string;
  activeColorScheme: ActiveColorScheme;
}

export type HookNames = (typeof HOOK_NAMES)[keyof typeof HOOK_NAMES];
export type FunctionNames =
  (typeof FUNCTION_NAMES)[keyof typeof FUNCTION_NAMES];

export interface ThemeConfig {
  colorScheme: ColorScheme;
  iconsSet: IconConfig;
  imagesSet: ImageConfig;
  // Will be change after ts migration
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  componentsConfig: Record<string, any>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  elementsConfig: Record<string, any>;
  hooksConfig: Record<string, unknown>;
  functions: Partial<Record<FunctionNames, unknown>>;
}
