import { useMemo } from 'react';
import { uniq } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';
import {
  calcImageWSizes,
  calcWUnitSrcSet,
  calcXUnitSrcSet,
  ensureCorrectImgMimeType,
  ORDERED_SUPPORTED_IMAGE_FORMATS
} from './utils';

type SrcSetUnitType = 'w' | 'x';

type UseCalcSrcSetsInput = {
  srcSetUnitsType: SrcSetUnitType;
  srcFileBase: string;
  srcExtension: string;
  sizesRange: string;
  sizes?: string;
  isFeatureEnabled: boolean;
};

type SrcSetItem = {
  imgType: string;
  srcSet: string;
};

export const useCalcSrcSets = ({
  srcSetUnitsType,
  srcFileBase,
  srcExtension,
  sizesRange,
  sizes,
  isFeatureEnabled
}: UseCalcSrcSetsInput): SrcSetItem[] => {
  const { responsiveImageConfig = {} } = useOtherSettings();
  const {
    imageSizes = [],
    formats = [],
    xSizes = [],
    isGifEnabled = false,
    isDisableOptimizeForWebp = false
  } = responsiveImageConfig as {
    imageSizes?: number[];
    formats?: string[];
    xSizes?: number[];
    isGifEnabled?: boolean;
    isDisableOptimizeForWebp?: boolean;
  };

  return useMemo(() => {
    if (
      (srcExtension === 'gif' && !isGifEnabled) ||
      !isFeatureEnabled ||
      (srcExtension === 'webp' && isDisableOptimizeForWebp)
    ) {
      return [];
    }

    const isWSrcSetSizeUnits = srcSetUnitsType === 'w';
    const totalFormats =
      srcExtension === 'gif' ? formats : uniq([srcExtension, ...formats]);

    let wImageSizesImageSizes: number[] = [];

    if (isWSrcSetSizeUnits) {
      wImageSizesImageSizes = calcImageWSizes({
        imageSizes,
        sizesRange,
        sizes
      });
    }

    return totalFormats
      .sort(
        (a, b) =>
          ORDERED_SUPPORTED_IMAGE_FORMATS.indexOf(a) -
          ORDERED_SUPPORTED_IMAGE_FORMATS.indexOf(b)
      )
      .map((format) => ({
        imgType: ensureCorrectImgMimeType(format),
        srcSet: isWSrcSetSizeUnits
          ? calcWUnitSrcSet({
              fileBase: srcFileBase,
              format,
              imageSizes: wImageSizesImageSizes,
              originalFormat: srcExtension
            })
          : calcXUnitSrcSet({
              fileBase: srcFileBase,
              format,
              xSizes
            })
      }));
  }, [
    srcExtension,
    responsiveImageConfig,
    sizes,
    sizesRange,
    srcFileBase,
    srcSetUnitsType,
    isFeatureEnabled,
    isDisableOptimizeForWebp
  ]);
};
