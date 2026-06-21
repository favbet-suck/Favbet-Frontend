/* eslint-disable import/first */
jest.mock('@namespace/common', () => {
  return {};
});

jest.mock('../useGetUserSegments', () => () => ({
  allSegmentsNames: ['name1', 'name2', 'name3'],
  userSegmentsNames: ['name1', 'name2']
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(() => [{ userInfoLoaded: true }, () => ({})])
}));
import { renderHook } from '@testing-library/react';
import useUserSegmentsIncludes from './index';

describe('segments/store/hooks/useUserSegmentsIncludes', () => {
  it('useUserSegmentsIncludes should return callback which check is exist segments array includes in user segments', () => {
    const { result } = renderHook(() => useUserSegmentsIncludes());

    expect(result.current(['name1'])).toEqual(true);
  });

  it('useUserSegmentsIncludes should return callback which check is exist segments array not includes in user segments', () => {
    const { result } = renderHook(() => useUserSegmentsIncludes());

    expect(result.current(['name3'])).toEqual(false);
  });

  it('useUserSegmentsIncludes should return callback which check is not exist segments array includes in user segments', () => {
    const { result } = renderHook(() => useUserSegmentsIncludes());

    expect(result.current(['name4'])).toEqual(true);
  });

  it('useUserSegmentsIncludes should return callback qith empty args', () => {
    const { result } = renderHook(() => useUserSegmentsIncludes());

    expect(result.current()).toEqual(true);
  });
});
