import { useFilter } from './index';
import { filter as filterMock } from './mock';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  scrollTo: jest.fn()
}));

jest.mock('../../constants', () => ({
  DEFAULT_PAGE_SIZE: 10
}));

describe('useFilter', () => {
  it('filter results', () => {
    const { result } = global.renderHookWithProps({
      providers: [],
      getHook: () => useFilter(filterMock)
    });
    const { filter, setPage, onFilterChange } = result.current;
    setPage(2);
    onFilterChange({ currentPage: 2 });

    expect(filter).toEqual(filterMock);
  });
});
