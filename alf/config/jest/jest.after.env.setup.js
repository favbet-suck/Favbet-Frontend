import '@testing-library/jest-dom';

import { act, cleanup } from '@testing-library/react';
import { storeResetFns } from '../../libs/helpers-store/src/utils/createHookStore/createBaseStore';

jest.mock('../../libs/helpers-store/src/utils/createHookStore/createBaseStore');
jest.mock('../../libs/helpers-store/src/utils/makeActions');

// Unmock in tests explicitly using jest.unmock() if you need to test for head tags
jest.mock('@namespace/common/src/hooks/useHead');

beforeEach(() => {
  jest.clearAllMocks();
});

afterEach(() => {
  cleanup();
});

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((value) => value),
    c: { formatCurrency: jest.fn() }
  })
}));

afterAll(() => {
  jest.restoreAllMocks();
});

afterEach(() => {
  act(() => {
    for (const resetFn of storeResetFns) {
      resetFn();
    }
  });
});
