import httpContext from 'express-http-context';
import { Logger } from 'pino';
import { InitialDeviceOptions } from '../../types/initialDeviceOptions';
import { PathsAliases } from '../../types/types';
import { logger } from '../logger';

export const getLogger = (): Logger =>
  (httpContext.get('logger') || logger) as Logger;

export const getUrl = (): string => httpContext.get('url') as string;

export const getRequestId = (): string =>
  httpContext.get('requestId') as string;

export const getPathWithoutLang = (): string =>
  httpContext.get('pathWithoutLang') as string;

export const getLanguage = (): string => httpContext.get('language') as string;

export const getPathsAliases = (): PathsAliases =>
  httpContext.get('pathsAliases') as PathsAliases;

export const getHiddenLanguageInUrl = (): string =>
  httpContext.get('hiddenLanguageInUrl') as string;

export const getUserBtag = (): string => httpContext.get('userBtag') as string;

export const getContextInitialDeviceOptions = (): InitialDeviceOptions =>
  httpContext.get('initialDeviceOptions') as InitialDeviceOptions;
