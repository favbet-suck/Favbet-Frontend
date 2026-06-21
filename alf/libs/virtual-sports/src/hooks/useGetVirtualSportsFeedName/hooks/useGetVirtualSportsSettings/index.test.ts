import { get } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';
import useGetVirtualSportsSettings from './index';

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn(() => ({}))
}));

jest.mock('lodash-es', () => ({
  get: jest.fn(() => ({}))
}));

describe('useGetVirtualSportsSettings', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const mockGetImplementation = (
    obj: Record<string, unknown>,
    key: string,
    defaultValue = {}
  ) => {
    (get as jest.Mock).mockImplementation(() => {
      return obj[key] || defaultValue;
    });
  };

  const renderUseGetVirtualSportsSettings = () => {
    return global.renderHookWithProps({
      getHook: () => useGetVirtualSportsSettings()
    });
  };

  it('should return virtualSportsSettings when it exists in otherSettings', () => {
    const searchKey = 'virtualSportsSettings';
    const virtualSportsSettings = { key: 'value' };
    const otherSettingsObj = {
      virtualSportsSettings,
      notVirtualSportsSettings: virtualSportsSettings
    };

    useOtherSettings.mockReturnValue(otherSettingsObj);
    mockGetImplementation(otherSettingsObj, searchKey);

    const { result } = renderUseGetVirtualSportsSettings();

    expect(result.current).toBe(virtualSportsSettings);
  });

  it('should return default value when virtualSportsSettings does not exist', () => {
    const defaultValue = {};
    const searchKey = 'virtualSportsSettings';
    const otherSettingsObj = {};

    useOtherSettings.mockReturnValue(otherSettingsObj);
    mockGetImplementation(otherSettingsObj, searchKey, defaultValue);

    const { result } = renderUseGetVirtualSportsSettings();

    expect(result.current).toBe(defaultValue);
  });
});
