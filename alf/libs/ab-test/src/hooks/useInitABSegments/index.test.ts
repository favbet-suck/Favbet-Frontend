import { renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms/src/storeSettings';
import { USER_ROLES } from '@namespace/user/src/constants';
import { useUserStore } from '@namespace/user/src/store';
import { abTestActions, useABTestStore } from '../../store';
import useInitABSegments from './index';

const { FETCH_AB_SEGMENTS } = jest.mocked(abTestActions);

jest.mock('@namespace/cms/src/storeSettings');

const useOtherSettingsMocked = useOtherSettings as jest.Mock;

describe('useInitABSegments', () => {
  beforeEach(() => {
    useOtherSettingsMocked.mockReturnValue({ isABSegmentsEnabled: true });
    FETCH_AB_SEGMENTS.mockReset();
    useABTestStore.setState({
      abSegments: [],
      isSegmentsLoaded: false
    });
  });

  it('should fetch AB segments', () => {
    useUserStore.setState({ role: USER_ROLES.USER });

    renderHook(() => useInitABSegments());

    expect(FETCH_AB_SEGMENTS).toHaveBeenCalled();
  });

  it('should not fetch AB segments if abSegments are already loaded', () => {
    useABTestStore.setState({
      abSegments: [2, 3, 5],
      isSegmentsLoaded: true
    });

    renderHook(() => useInitABSegments());

    expect(FETCH_AB_SEGMENTS).not.toHaveBeenCalled();
  });

  it('should not fetch AB segments if AB segments are not enabled', () => {
    useOtherSettingsMocked.mockReturnValue({ isABSegmentsEnabled: false });

    renderHook(() => useInitABSegments());

    expect(FETCH_AB_SEGMENTS).not.toHaveBeenCalled();
  });

  it('should not fetch AB segments if user role is not USER', () => {
    renderHook(() => useInitABSegments());

    expect(FETCH_AB_SEGMENTS).not.toHaveBeenCalled();
  });
});
