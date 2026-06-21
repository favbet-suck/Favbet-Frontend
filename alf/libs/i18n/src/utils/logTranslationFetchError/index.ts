import { logAction } from '@namespace/analytics';

export const logTranslationFetchError =
  (actionName: string) => (error: Error) => {
    console.error(actionName);
    logAction(actionName, { error });
  };
