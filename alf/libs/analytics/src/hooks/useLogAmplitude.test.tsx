import { renderHook } from '@testing-library/react';
import { useUserStore } from '@namespace/user/src/store';
import { useLogAmplitude } from './useLogAmplitude';

jest.mock('@namespace/cms', () => ({
  __esModule: true,
  useAmplitudeSettings: jest.fn(() => ({ web: undefined })),
  useGeneralRoutes: jest.fn(() => ({})),
  useOtherSettings: jest.fn(() => ({}))
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(() => [{}])
}));

jest.mock('@namespace/cms/src/hooks/useAmplitudeSettings', () => ({
  useAmplitudeSettings: jest.fn(() => ({
    web: undefined
  }))
}));

jest.mock('@namespace/cms/src/storeSettings', () => ({
  useGeneralRoutes: jest.fn(() => ({}))
}));

jest.mock('./useGetAmplitude', () => ({
  __esModule: true,
  default: jest.fn(() => ({
    amplitude: undefined
  }))
}));

const mockUser = [{ id: '123', role: 'user' }];

describe('useLogAmplitude', () => {
  it('does not throw an error when web is undefined', () => {
    useUserStore.setState(mockUser);

    const { result } = renderHook(() => useLogAmplitude());

    expect(() => result.current({ actionName: 'event' })).not.toThrow();
  });
});
