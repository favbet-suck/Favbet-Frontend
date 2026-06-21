import { Translations } from '../types/translations';

const addTimeout = <T>(promise: Promise<T>, timeout = 30_000) => {
  const timeoutPromise = new Promise<T>((_, reject) => {
    setTimeout(() => reject(new Error(`Request timed out`)), timeout);
  });

  return Promise.race([promise, timeoutPromise]);
};

const isSkipFallbackTranslations =
  import.meta.env.IS_SKIP_FALLBACK_TRANSLATIONS === 'true';

export const getFallbackTranslations = (): Promise<Translations> => {
  if (isSkipFallbackTranslations) {
    return Promise.resolve({} as Translations);
  }

  // @ts-expect-error TODO: investigate how to handle correct type
  return addTimeout<Translations>(import('../en.json'));
};
