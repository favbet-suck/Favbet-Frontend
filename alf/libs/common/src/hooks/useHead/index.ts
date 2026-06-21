// eslint-disable-next-line no-restricted-imports
import { useHead as useUnheadHead } from '@unhead/react';
import type { HeadEntryOptions, UseHeadInput } from 'unhead/types';
import { IS_SERVER_RENDER } from '@namespace/helpers';

/**
 * @description Manage document head tags.
 * Before use:
 * Refer to @link https://unhead.unjs.io/docs/react/head/guides/core-concepts/handling-duplicates for important info on link deduplication.
 * Refer to @link https://unhead.unjs.io/docs/react/head/guides/core-concepts/inner-content for info on handling script tags/json.
 */
export const useHead = (input?: UseHeadInput, options?: HeadEntryOptions) => {
  let actualInput = input;
  let actualOptions = options;

  // TODO Not sure if this is needed anymore. Need SSR team to make sense of this.
  if (IS_SERVER_RENDER) {
    actualInput = undefined;
    actualOptions = undefined;
  }

  return useUnheadHead(actualInput, actualOptions);
};
