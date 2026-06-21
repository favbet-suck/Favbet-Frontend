import { act, renderHook } from '@testing-library/react';
import { getLocalStorageValue } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';
import { useSportsbookStore } from '../../store';
import { HeadGroup, useActiveHeadGroups } from './index';

jest.mock('@namespace/lite-mode', () => ({
  useLiteModeStore: {
    getState: () => ({ liteMode: false })
  }
}));

jest.mock('@namespace/helpers', () => ({
  getLocalStorageValue: jest.fn(),
  setLocalStorageValue: jest.fn(),
  getCountryIdFromCookie: jest.fn().mockReturnValue(null),
  getSessionStorageValue: jest.fn().mockReturnValue(null),
  setSessionStorageValue: jest.fn(),
  removeSessionStorageItem: jest.fn(),
  LOCAL_STORAGE_KEYS: {
    USER_SEGMENTS_FILTER: 'USER_SEGMENTS_FILTER',
    ACTIVE_GROUPS: 'ACTIVE_GROUPS'
  },
  SESSION_STORAGE_KEYS: {
    TRANSLATION_KEYS_SHOW: 'TRANSLATION_KEYS_SHOW'
  },
  ...jest.requireActual('@namespace/helpers/src/types/invertObjectSafely')
}));

jest.mock('../../store', () => {
  const actualStore = jest.requireActual('../../store/store');
  return {
    useSportsbookStore: actualStore.useSportsbookStore
  };
});

describe('useActiveHeadGroups', () => {
  const mockSportId = 1;
  const mockServiceId = 2;
  const mockLanguage = 'en';
  const mockUser = { id: 12345 };

  const mockSportHeadGroups: HeadGroup[] = [
    {
      marketTemplateId: 1,
      marketTemplateName: 'Group 1',
      marketTemplateWeight: 1,
      marketTypeCount: 1,
      marketTypeId: 1,
      outcomeTypeNames: [],
      resultTypeId: 1,
      resultTypeName: 'Result 1',
      resultTypeWeight: 1,
      sportId: 1
    },
    {
      marketTemplateId: 2,
      marketTemplateName: 'Group 2',
      marketTemplateWeight: 2,
      marketTypeCount: 1,
      marketTypeId: 1,
      outcomeTypeNames: [],
      resultTypeId: 1,
      resultTypeName: 'Result 2',
      resultTypeWeight: 2,
      sportId: 1
    },
    {
      marketTemplateId: 3,
      marketTemplateName: 'Group 3',
      marketTemplateWeight: 3,
      marketTypeCount: 1,
      marketTypeId: 1,
      outcomeTypeNames: [],
      resultTypeId: 1,
      resultTypeName: 'Result 3',
      resultTypeWeight: 3,
      sportId: 1
    }
  ];

  beforeEach(() => {
    (useI18n as jest.Mock).mockReturnValue({ language: mockLanguage });

    useSportsbookStore.setState({
      headGroups: { [mockSportId]: mockSportHeadGroups }
    });

    useUserStore.setState(mockUser);
  });

  it('should initialize with sport head groups if no user head groups are stored', () => {
    (getLocalStorageValue as jest.Mock).mockReturnValue(null);

    const { result } = renderHook(() =>
      useActiveHeadGroups(false, 2, mockSportId, mockServiceId)
    );

    expect(result.current[0]).toEqual(mockSportHeadGroups.slice(0, 2));
  });

  it('should initialize with user head groups when user groups are enabled', () => {
    const mockUserHeadGroups = { [mockSportId]: [2, 1] };
    (getLocalStorageValue as jest.Mock).mockReturnValue(mockUserHeadGroups);

    const { result } = renderHook(() =>
      useActiveHeadGroups(true, 2, mockSportId, mockServiceId)
    );

    expect(result.current[0]).toEqual([
      mockSportHeadGroups[1],
      mockSportHeadGroups[0]
    ]);
  });

  it('should save active head groups to localStorage when they change', () => {
    const mockUserHeadGroups = { [mockSportId]: [2, 1] };
    (getLocalStorageValue as jest.Mock).mockReturnValue(mockUserHeadGroups);

    const newState = [
      {
        marketTemplateId: 3,
        marketTemplateName: 'Group 3',
        marketTemplateWeight: 1,
        marketTypeCount: 1,
        marketTypeId: 1,
        outcomeTypeNames: [],
        resultTypeId: 1,
        resultTypeName: 'Result 3',
        resultTypeWeight: 1,
        sportId: 1
      }
    ];

    const { result } = renderHook(() =>
      useActiveHeadGroups(true, 2, mockSportId, mockServiceId)
    );

    const setState = result.current[1] as (value: HeadGroup[]) => void;

    act(() => {
      setState(newState);
    });

    expect(result.current[0]).toEqual(newState);
  });

  it('should update active head groups when sport head groups change', () => {
    const { result, rerender } = renderHook(
      ({ sportId }) => useActiveHeadGroups(false, 2, sportId, mockServiceId),
      {
        initialProps: { sportId: mockSportId }
      }
    );

    useSportsbookStore.setState({
      headGroups: {
        2: [
          {
            marketTemplateId: 4,
            marketTemplateName: 'Group 4',
            marketTemplateWeight: 1,
            marketTypeCount: 1,
            marketTypeId: 1,
            outcomeTypeNames: [],
            resultTypeId: 1,
            resultTypeName: 'Result 4',
            resultTypeWeight: 1,
            sportId: 1
          },
          {
            marketTemplateId: 5,
            marketTemplateName: 'Group 5',
            marketTemplateWeight: 1,
            marketTypeCount: 1,
            marketTypeId: 1,
            outcomeTypeNames: [],
            resultTypeId: 1,
            resultTypeName: 'Result 5',
            resultTypeWeight: 1,
            sportId: 1
          }
        ]
      }
    });

    rerender({ sportId: 2 });

    expect(result.current[0]).toEqual([
      {
        marketTemplateId: 4,
        marketTemplateName: 'Group 4',
        marketTemplateWeight: 1,
        marketTypeCount: 1,
        marketTypeId: 1,
        outcomeTypeNames: [],
        resultTypeId: 1,
        resultTypeName: 'Result 4',
        resultTypeWeight: 1,
        sportId: 1
      },
      {
        marketTemplateId: 5,
        marketTemplateName: 'Group 5',
        marketTemplateWeight: 1,
        marketTypeCount: 1,
        marketTypeId: 1,
        outcomeTypeNames: [],
        resultTypeId: 1,
        resultTypeName: 'Result 5',
        resultTypeWeight: 1,
        sportId: 1
      }
    ]);
  });
});
