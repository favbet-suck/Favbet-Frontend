import { renderHook } from '@testing-library/react';
import { useSiteSettings } from '@namespace/cms';
import { useColorScheme } from '@namespace/themes';
import {
  doubleNormalizedBsFundsBonus,
  normalizedCrmFundsBonus,
  normalizedJackpotWin
} from '../../mocks';
import { useBonusesStore } from '../../store';
import { BonusesStateType } from '../../types';
import { useBonusImageUrl } from './index';

jest.mock('@namespace/cms', () => ({
  useSiteSettings: jest.fn()
}));

jest.mock('@namespace/themes', () => ({
  useColorScheme: jest.fn()
}));

jest.mock('../../store', () => ({
  useBonusesStore: jest.fn()
}));

const pwbAccent = 'accent20';
const jackpotAccent = 'accent70';
const crmFundsAccent = 'accent60';

describe('useBonusImageUrl', () => {
  const mockBonusTemplatesImages = {
    baseUrl: 'bonus-images',
    defaultBonusImage: 'default-bonus.png',
    bsTemplates: [
      { btId: 1, url: 'bs-template-1.png' },
      { btId: 2, url: 'bs-template-2.png' }
    ],
    crmTemplates: [
      { btId: 3, url: 'crm-template-3.png' },
      { btId: 4, url: 'crm-template-4.png' }
    ],
    defaultBonusImageByType: {
      accent20: 'default-accent20.png',
      accent60: 'default-accent60.png'
    }
  };

  const mockBonusesAndJackpotsImages = {
    baseUrl: 'jackpot-images',
    jackpotImages: {
      mini: 'mini-jackpot.png',
      major: 'major-jackpot.png',
      mega: 'mega-jackpot.png',
      minor: 'minor-jackpot.png',
      default: 'default-jackpot.png'
    }
  };

  beforeEach(() => {
    (useSiteSettings as jest.Mock).mockReturnValue({
      bonusesAndJackpotsImages: mockBonusesAndJackpotsImages,
      otherSettings: {
        isNewBonusImagesEnabled: true
      }
    });

    (useColorScheme as jest.Mock).mockReturnValue({
      colorScheme: {
        selectedColorMode: 'dark'
      }
    });

    (useBonusesStore as unknown as jest.Mock).mockReturnValue(
      mockBonusTemplatesImages as Partial<BonusesStateType>
    );
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should return oldImageUrl when isNewBonusImagesEnabled is false', () => {
    const oldImageUrl = 'old-image-url.png';

    (useSiteSettings as jest.Mock).mockReturnValue({
      bonusesAndJackpotsImages: mockBonusesAndJackpotsImages,
      otherSettings: {
        isNewBonusImagesEnabled: false
      }
    });

    const { result } = renderHook(() =>
      useBonusImageUrl(
        { ...doubleNormalizedBsFundsBonus, bonusModelId: 1 },
        oldImageUrl
      )
    );

    expect(result.current).toEqual({
      accentImageUrl: oldImageUrl,
      defaultImageUrl: ''
    });
  });

  it('should return jackpot image URL for "minor" jackpot type ', () => {
    const { result } = renderHook(() => useBonusImageUrl(normalizedJackpotWin));

    expect(result.current).toEqual({
      accentImageUrl: `/jackpot-images/${jackpotAccent}/minor-jackpot.png`,
      defaultImageUrl: ''
    });
  });

  it('should use default jackpot image when jackpotType is wrong', () => {
    const bonusData = {
      ...normalizedJackpotWin,
      jackpotType: undefined
    };

    const { result } = renderHook(() => useBonusImageUrl(bonusData));

    expect(result.current).toEqual({
      accentImageUrl: `/jackpot-images/${jackpotAccent}/default-jackpot.png`,
      defaultImageUrl: ''
    });
  });

  it('should return BS bonus image URL for BS bonus type with bonusModelId=1', () => {
    const bonusData = {
      ...doubleNormalizedBsFundsBonus,
      bonusModelId: 1
    };

    const { result } = renderHook(() => useBonusImageUrl(bonusData));

    expect(result.current).toEqual({
      accentImageUrl: `/bonus-images/${pwbAccent}/bs-template-1.png`,
      defaultImageUrl: '/bonus-images/dark/bs-template-1.png'
    });
  });

  it('should return CRM bonus image URL for CRM bonus type with bonusModelId=3', () => {
    const bonusData = {
      ...normalizedCrmFundsBonus,
      bonusModelId: 3
    };

    const { result } = renderHook(() => useBonusImageUrl(bonusData));

    expect(result.current).toEqual({
      accentImageUrl: `/bonus-images/${crmFundsAccent}/crm-template-3.png`,
      defaultImageUrl: '/bonus-images/dark/crm-template-3.png'
    });
  });

  it('should use defaultBonusImageByType when template is not found for BS bonus with not existed bonusModelId=12', () => {
    const { result } = renderHook(() =>
      useBonusImageUrl(doubleNormalizedBsFundsBonus)
    );

    expect(result.current).toEqual({
      accentImageUrl: `/bonus-images/${pwbAccent}/default-accent20.png`,
      defaultImageUrl: `/bonus-images/dark/default-accent20.png`
    });
  });

  it('should use defaultBonusImage when template and defaultBonusImageByType are not found for BS bonus with accent20', () => {
    (useBonusesStore as unknown as jest.Mock).mockReturnValue({
      ...mockBonusTemplatesImages,
      defaultBonusImageByType: { accent60: 'image.png' }
    } as Partial<BonusesStateType>);

    const { result } = renderHook(() =>
      useBonusImageUrl(doubleNormalizedBsFundsBonus)
    );

    expect(result.current).toEqual({
      accentImageUrl: `/bonus-images/${pwbAccent}/default-bonus.png`,
      defaultImageUrl: `/bonus-images/dark/default-bonus.png`
    });
  });

  it('should use defaultBonusImageByType when template is not found for CRM bonus with accent60', () => {
    const bonusData = {
      ...normalizedCrmFundsBonus,
      bonusModelId: 6
    };

    const { result } = renderHook(() => useBonusImageUrl(bonusData));

    expect(result.current).toEqual({
      accentImageUrl: `/bonus-images/${crmFundsAccent}/default-accent60.png`,
      defaultImageUrl: '/bonus-images/dark/default-accent60.png'
    });
  });

  it('should use defaultBonusImage when template and defaultBonusImageByType are not found for CRM bonus', () => {
    (useBonusesStore as unknown as jest.Mock).mockReturnValue({
      ...mockBonusTemplatesImages,
      defaultBonusImageByType: { accent20: 'image.png' }
    } as Partial<BonusesStateType>);

    const { result } = renderHook(() =>
      useBonusImageUrl(normalizedCrmFundsBonus)
    );

    expect(result.current).toEqual({
      accentImageUrl: `/bonus-images/${crmFundsAccent}/default-bonus.png`,
      defaultImageUrl: '/bonus-images/dark/default-bonus.png'
    });
  });
});
