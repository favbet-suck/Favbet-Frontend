import { FFunction } from '@namespace/i18n';

const MINUTES = 1_000;

export const limitFormat = (
  value: string | number = '',
  { f, format }: { f: FFunction; format: string }
): string => {
  if (!value) {
    return '';
  }

  return f.getDateTime({ date: +value * MINUTES }).toFormat(format);
};
