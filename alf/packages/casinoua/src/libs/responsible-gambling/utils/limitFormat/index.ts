import { FormatOptions } from '../../types';

const MINUTES = 1_000;

const limitFormat = ({ f, format }: FormatOptions, value?: string | number) => {
  if (!value) {
    return '';
  }

  return f.getDateTime({ date: +value * MINUTES }).toFormat(format);
};

export default limitFormat;
