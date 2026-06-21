import { useMemo } from 'react';
import { useSiteSettings } from '@namespace/cms';
import { useColorScheme } from '@namespace/themes';
import { useBonusesStore } from '../../store';
import {
  DoubleNormalizedBsBonusType,
  NormalizedBsDepositBonus,
  NormalizedCrmDepositFreeSpinBonus,
  NormalizedCrmDepositFundsBonus,
  NormalizedCrmFreeSpinBonusType,
  NormalizedCrmFundsBonusType,
  NormalizedCrmRiskFreeBonusType,
  NormalizedJackpotBonusType
} from '../../types';

type BonusType =
  | NormalizedCrmFundsBonusType
  | NormalizedCrmFreeSpinBonusType
  | NormalizedCrmRiskFreeBonusType
  | DoubleNormalizedBsBonusType
  | NormalizedJackpotBonusType
  | NormalizedBsDepositBonus
  | NormalizedCrmDepositFreeSpinBonus
  | NormalizedCrmDepositFundsBonus;

const isJackpotBonusType = (
  bonus: BonusType
): bonus is NormalizedJackpotBonusType => {
  return 'isJackpotBonus' in bonus;
};

// to ensure baseUrl always starts with a slash
const normalizeBaseUrl = (baseUrl: string) => {
  if (!baseUrl) {
    return '';
  }

  return baseUrl.startsWith('/') ? baseUrl : `/${baseUrl}`;
};

export const useBonusImageUrl = (
  bonusData: BonusType,
  oldImageUrl?: string
) => {
  const { bonusesAndJackpotsImages = {}, otherSettings = {} } =
    useSiteSettings();
  const { isNewBonusImagesEnabled = false } = otherSettings;
  const bonusTemplatesImages = useBonusesStore('bonusTemplatesImages');
  const { imageColorAccent = '' } = bonusData;

  const { isJackpotBonus, jackpotType } = isJackpotBonusType(bonusData)
    ? bonusData
    : {};

  const { bonusModelId, isBsBonus } = !isJackpotBonusType(bonusData)
    ? bonusData
    : {};

  const { colorScheme } = useColorScheme();
  const { selectedColorMode } = colorScheme;

  const bonusImagesUrl = useMemo(() => {
    const {
      baseUrl: bonusImageBaseUrl,
      defaultBonusImage,
      bsTemplates = [],
      crmTemplates = [],
      defaultBonusImageByType = {}
    } = bonusTemplatesImages;

    const normalizedBonusBaseUrl = normalizeBaseUrl(bonusImageBaseUrl);

    if (isBsBonus) {
      const { url } =
        bsTemplates.find(({ btId }) => btId === bonusModelId) || {};

      return {
        accentImageUrl: `${normalizedBonusBaseUrl}/${imageColorAccent}/${
          url || defaultBonusImageByType[imageColorAccent] || defaultBonusImage
        }`,
        defaultImageUrl: `${normalizedBonusBaseUrl}/${selectedColorMode}/${
          url || defaultBonusImageByType[imageColorAccent] || defaultBonusImage
        }`
      };
    }

    const { url } =
      crmTemplates.find(({ btId }) => btId === bonusModelId) || {};

    return {
      accentImageUrl: `${normalizedBonusBaseUrl}/${imageColorAccent}/${
        url || defaultBonusImageByType[imageColorAccent] || defaultBonusImage
      }`,
      defaultImageUrl: `${normalizedBonusBaseUrl}/${selectedColorMode}/${
        url || defaultBonusImageByType[imageColorAccent] || defaultBonusImage
      }`
    };
  }, [
    bonusModelId,
    bonusTemplatesImages,
    imageColorAccent,
    isBsBonus,
    selectedColorMode
  ]);

  const jackpotImagesUrl = useMemo(() => {
    const { baseUrl: jackpotImageBaseUrl, jackpotImages = {} } =
      bonusesAndJackpotsImages;
    const { default: defaultJackpotImage } = jackpotImages;

    const normalizedJackpotBaseUrl = normalizeBaseUrl(jackpotImageBaseUrl);

    return {
      accentImageUrl: `${normalizedJackpotBaseUrl}/${imageColorAccent}/${
        jackpotType ? jackpotImages[jackpotType] : defaultJackpotImage
      }`,
      defaultImageUrl: ''
    };
  }, [bonusesAndJackpotsImages, imageColorAccent, jackpotType]);

  return useMemo(() => {
    if (!isNewBonusImagesEnabled) {
      return { accentImageUrl: oldImageUrl, defaultImageUrl: '' };
    }

    return isJackpotBonus ? jackpotImagesUrl : bonusImagesUrl;
  }, [
    isNewBonusImagesEnabled,
    isJackpotBonus,
    jackpotImagesUrl,
    bonusImagesUrl,
    oldImageUrl
  ]);
};
