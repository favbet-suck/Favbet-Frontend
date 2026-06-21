import { DateTime, Duration } from 'luxon';

/**
 * @param {String|DateTime|Duration} src
 * @param {function} format
 * @returns {String}
 */

type SourceType = DateTime | Duration | string[];

type FormatFunction =
  | ((src: DateTime) => string)
  | ((src: Duration) => string)
  | ((src: string[]) => string);

export const formatBonusValue = (src: SourceType, format: FormatFunction) => {
  try {
    // Use type assertion to tell TypeScript that the format function can handle the src type
    return (format as (value: typeof src) => string)(src);
  } catch {
    console.error(
      `Invalid value/format pair. Value: ${src}, format: ${format}`
    );

    return src;
  }
};
