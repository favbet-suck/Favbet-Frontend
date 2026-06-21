import { renderHook } from '@testing-library/react';
import * as cmsModule from '@namespace/cms';
import { sportsbookActions } from '../../store';
import { useRemoveLineOnNavigate } from './index';
import * as helpers from './utils';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useRef: jest.fn().mockReturnValue({ current: '/some-path' })
}));
jest.mock('@namespace/i18n', () => ({
  useLocation: jest.fn().mockReturnValue({ pathname: '/some-path' })
}));
jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn().mockReturnValue({
    sports: {
      disableLineCaching: false
    }
  }),
  useGeneralRoutes: jest.fn()
}));
jest.mock('../../store', () => ({
  sportsbookActions: {
    SET_IS_LINE_CACHED: jest.fn(),
    REMOVE_ALL_LINES: jest.fn()
  }
}));
jest.mock('./utils', () => ({
  isDetailsPage: jest.fn(),
  isListPage: jest.fn(),
  isPreMatchPage: jest.fn(),
  isPreMatchSportsPage: jest.fn(),
  isLiveListPage: jest.fn()
}));

describe('useRemoveLineOnNavigate', () => {
  beforeEach(() => {
    jest
      .spyOn(cmsModule, 'useGeneralRoutes')
      .mockReturnValue(['route1', 'route2']);
  });

  it('should set line cache on navigating from list to details', () => {
    (helpers.isListPage as jest.Mock).mockReturnValue(true);
    (helpers.isDetailsPage as jest.Mock).mockReturnValueOnce(true);

    renderHook(() => useRemoveLineOnNavigate());

    expect(sportsbookActions.SET_IS_LINE_CACHED).toHaveBeenCalledWith(true);
    expect(sportsbookActions.REMOVE_ALL_LINES).not.toHaveBeenCalled();
  });

  it('should not clear cache on navigating back to a previous list', () => {
    (helpers.isDetailsPage as jest.Mock).mockReturnValueOnce(true);

    renderHook(() => useRemoveLineOnNavigate());

    expect(sportsbookActions.REMOVE_ALL_LINES).not.toHaveBeenCalled();
  });

  it('should clear all lines except teasers on sport change in pre-match pages', () => {
    (helpers.isPreMatchSportsPage as jest.Mock).mockReturnValue(true);

    renderHook(() => useRemoveLineOnNavigate());

    expect(sportsbookActions.REMOVE_ALL_LINES).toHaveBeenCalledWith([
      'teasers2'
    ]);
    expect(sportsbookActions.SET_IS_LINE_CACHED).not.toHaveBeenCalled();
  });

  it('should clear all lines except top live events on live list page', () => {
    (helpers.isLiveListPage as jest.Mock).mockReturnValue(true);

    renderHook(() => useRemoveLineOnNavigate());

    expect(sportsbookActions.REMOVE_ALL_LINES).toHaveBeenCalledWith([
      'teasers2',
      'topLiveEvents'
    ]);
    expect(sportsbookActions.SET_IS_LINE_CACHED).not.toHaveBeenCalled();
  });
});
