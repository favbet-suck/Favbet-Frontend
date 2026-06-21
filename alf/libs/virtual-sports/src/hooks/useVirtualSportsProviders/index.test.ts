import { SiteSettingsContext } from '@namespace/cms';
import { PROVIDERS } from '../../constants';
import useVirtualSportsProviders from './index';

jest.mock('@namespace/sports', () => ({
  SPORT_IDS: {}
}));

const mockProviders = Object.keys(PROVIDERS).slice(0, 1);
const mockResult = Object.values(PROVIDERS).slice(0, 1);

describe('@virtual-sports/hooks/useVirtualSportsProviders', () => {
  const renderUseVirtualSportsProviders = (virtualSports = {}) =>
    global.renderHookWithProps({
      providers: [
        {
          providerComponent: SiteSettingsContext.Provider,
          value: [{ virtualSports }]
        }
      ],
      getHook: () => useVirtualSportsProviders()
    });

  it('should return default providers list if not defined in site settings', () => {
    const { result } = renderUseVirtualSportsProviders();

    expect(result.current).toEqual(Object.values(PROVIDERS));
  });

  it('should return providers list defined in site settings', () => {
    const { result } = renderUseVirtualSportsProviders({
      providers: mockProviders
    });

    expect(result.current).toEqual(mockResult);
  });
});
