import { BOX_SIZES_VALUE } from './constants';

export const expandSizeValues = (
  values: string
): string | number | undefined => {
  if (values.includes(' ')) {
    return values.replace(/\S+/g, (s) => {
      const size = BOX_SIZES_VALUE[s as keyof typeof BOX_SIZES_VALUE];
      return size !== undefined ? `${size}px` : '0';
    });
  }
  const size = BOX_SIZES_VALUE[values as keyof typeof BOX_SIZES_VALUE];
  return size !== undefined ? size : '0';
};
