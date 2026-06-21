import { get } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';
import { Device, useDeviceStore } from '@namespace/device';

const calculateHeightByImageRatio = (
  width: number = 1,
  height: number = 1
): number => {
  if (width <= 0) {
    return 0;
  }
  return (height / width) * 100;
};

const DEFAULT_SIZE: [number, number] = [16, 9];

const toSizeTuple = (value: unknown): [number, number] => {
  if (!Array.isArray(value) || value.length < 2) {
    return DEFAULT_SIZE;
  }

  const width = Number(value[0]);
  const height = Number(value[1]);

  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0) {
    return DEFAULT_SIZE;
  }

  return [width, height];
};

type UseImageHeightPercentageArgs = {
  bannerType: string;
};

export const useImageHeightPercentage = ({
  bannerType
}: UseImageHeightPercentageArgs): number => {
  const { casino } = useOtherSettings();
  const { pageType } = useDeviceStore() as Device;

  const rawSize = get(
    casino,
    `bannersImageSize.${pageType}.${bannerType}`,
    DEFAULT_SIZE
  );

  const [bannerWidth, bannerHeight] = toSizeTuple(rawSize);

  return calculateHeightByImageRatio(bannerWidth, bannerHeight);
};
