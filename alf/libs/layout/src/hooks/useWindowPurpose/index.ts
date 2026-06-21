import {
  useCreateWindowChangeUrl,
  useDisableScrollRestore
} from '@namespace/common';

export const useWindowPurpose = () => {
  useCreateWindowChangeUrl();
  useDisableScrollRestore();
};
