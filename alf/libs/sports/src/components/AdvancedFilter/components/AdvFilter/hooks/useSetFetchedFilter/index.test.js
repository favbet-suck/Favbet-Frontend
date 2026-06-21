import { useContext } from 'react';
import { act } from '@testing-library/react';
import { useAdvFilterStore } from '../../../../../../storeAdvFilter';
import {
  AdvFilterInnerContext,
  AdvFilterInnerProvider,
  useAdvFilterInnerCtxActions
} from '../../store';
import { useSetFetchedFilter } from './index';

const advFilter = [
  {
    sportId: 1,
    categoryId: 1012,
    status: 'active',
    name: ['Soccer', 'Germany']
  },
  { sportId: 73, name: ['Formula 1'] }
];
const advFilterUa = [
  {
    sportId: 1,
    categoryId: 1012,
    status: 'active',
    name: ['Футбол', 'Німеччина']
  },
  { sportId: 73, name: ['Формула 1'] }
];

const advFilterSports = [{ id: 1 }, { id: 73 }];

const innerFilter = {
  filter: [
    {
      categoryId: 1012,
      sportId: 1,
      status: 'active',
      name: ['Soccer', 'Germany']
    }
  ],
  inactiveFilter: [{ sportId: 73, name: ['Formula 1'] }],
  selectedSportId: 1
};
const innerFilterUa = {
  filter: [
    {
      categoryId: 1012,
      name: ['Футбол', 'Німеччина'],
      sportId: 1,
      status: 'active'
    }
  ],
  inactiveFilter: [
    {
      name: ['Формула 1'],
      sportId: 73
    }
  ],
  selectedSportId: null
};

jest.mock('../../../../../../storeAdvFilter', () => ({
  useAdvFilterStore: jest.fn((arg) => {
    switch (arg) {
      case 'advFilter':
        return advFilter;
      case 'advFilterSports':
        return advFilterSports;
      default:
        return null;
    }
  })
}));

jest.mock('../../store', () => ({
  AdvFilterInnerContext:
    jest.requireActual('../../store').AdvFilterInnerContext,
  AdvFilterInnerProvider:
    jest.requireActual('../../store').AdvFilterInnerProvider,
  useAdvFilterInnerCtxActions: jest.fn().mockReturnValue({
    SET_FILTER_SELECTION: jest.fn(),
    RESET_FILTER_SELECTION: jest.fn()
  })
}));

const r = (getHook) =>
  global.renderHookWithProps({
    providers: [AdvFilterInnerProvider],
    getHook
  });

describe('useSetFetchedFilter', () => {
  it('should set filter from outer store', () => {
    const { result: actions } = r(() => useAdvFilterInnerCtxActions());
    expect(actions.error).toBeUndefined();
    const { SET_FILTER_SELECTION } = actions.current;

    const { result } = r(() => useSetFetchedFilter());
    expect(result.error).toBeUndefined();

    expect(SET_FILTER_SELECTION).toHaveBeenCalledWith(innerFilter);
  });

  it('should set filter only once if nothing changed in outer store', async () => {
    const { result: actions } = r(() => useAdvFilterInnerCtxActions());
    expect(actions.error).toBeUndefined();
    const { SET_FILTER_SELECTION } = actions.current;

    const { result, rerender } = r(() => useSetFetchedFilter());
    expect(result.error).toBeUndefined();

    rerender();

    expect(SET_FILTER_SELECTION).toHaveBeenCalledTimes(1);
  });

  it('should update filter with new localized data', async () => {
    let result;

    useAdvFilterStore
      .mockReturnValueOnce(advFilterUa)
      .mockReturnValueOnce(advFilterSports);
    useAdvFilterInnerCtxActions.mockImplementationOnce(
      jest.requireActual('../../store').useAdvFilterInnerCtxActions
    );

    await act(() => {
      ({ result } = r(() => {
        const { useStore: useAdvFilterInnerStore } = useContext(
          AdvFilterInnerContext
        );
        useAdvFilterInnerStore.getState.mockReturnValueOnce(innerFilter);

        useSetFetchedFilter();

        return useAdvFilterInnerStore;
      }));
    });

    expect(result.current.getState()).toStrictEqual(innerFilterUa);
  });
});
