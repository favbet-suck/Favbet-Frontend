import { ENDPOINTS } from '@namespace/endpoints';

type CalcWUnitSrcSetInput = {
  fileBase: string;
  format: string;
  imageSizes: number[];
  originalFormat: string;
};

type CalcXUnitSrcSetInput = {
  fileBase: string;
  format: string;
  xSizes: number[];
};

type CalcImageWSizesInput = {
  imageSizes: number[];
  sizesRange: string;
  sizes?: string;
};

export const calcWUnitSrcSet = ({
  fileBase,
  format,
  imageSizes,
  originalFormat
}: CalcWUnitSrcSetInput): string => {
  return imageSizes
    .map((imgSize) => {
      const cdnLink = `${ENDPOINTS.CMS.CF_IMAGES}/format=${format},w=${imgSize}${encodeURI(
        fileBase
      )}.${originalFormat} ${imgSize}w`;

      return cdnLink;
    })
    .join(', ');
};

export const calcXUnitSrcSet = ({
  fileBase,
  format,
  xSizes
}: CalcXUnitSrcSetInput): string => {
  return xSizes
    .map((xSize) => `${encodeURI(fileBase)}@${xSize}x.${format} ${xSize}x`)
    .join(', ');
};

export const getFileBaseAndExtension = (path?: string): [string, string] => {
  if (!path) {
    return ['', ''];
  }

  const extension = path.substring(path.lastIndexOf('.') + 1);
  const fileBase = path.replace(`.${extension}`, '');

  return [fileBase, extension];
};

export const calcImageWSizes = ({
  imageSizes,
  sizesRange,
  sizes
}: CalcImageWSizesInput): number[] => {
  if (!sizes) {
    return imageSizes;
  }

  const [minImageSize, maxImageSize] = sizesRange.split('-');

  return imageSizes.slice(
    imageSizes.indexOf(Number(minImageSize)),
    imageSizes.indexOf(Number(maxImageSize)) + 1
  );
};

export const ensureCorrectImgMimeType = (format: string): string => {
  if (format === 'jpg') {
    return 'image/jpeg';
  }

  return `image/${format}`;
};

export const ORDERED_SUPPORTED_IMAGE_FORMATS = [
  'avif',
  'webp',
  'png',
  'jpeg',
  'jpg'
];
