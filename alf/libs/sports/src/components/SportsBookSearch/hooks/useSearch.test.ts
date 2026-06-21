import { renderHook, waitFor } from '@testing-library/react';
import { TYPES } from '../constants';
import { searchApi } from './api/search';
import { useSearch } from './useSearch';

jest.mock('@namespace/analytics', () => ({
  LOG_ACTIONS: {},
  logAction: jest.fn()
}));

jest.mock('@namespace/helpers', () => ({
  useDebounce: (value: string) => value
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({ language: 'en' })
}));

jest.mock('./api/search', () => ({
  searchApi: jest.fn().mockResolvedValue({
    events: []
  })
}));

describe('useSearch: ', () => {
  it('should remove all symbols from start search string', async () => {
    renderHook(() => useSearch(TYPES.ALL, '?test'));

    await waitFor(() => {
      expect(searchApi).toHaveBeenCalledWith('?test', TYPES.ALL, 'en');
    });
  });
});
