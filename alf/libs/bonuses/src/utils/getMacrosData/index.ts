import { DateTime, Duration } from 'luxon';
import { mapObjIndexed, path } from 'ramda';
import {
  BONUS_CONTENT_MACRO_TO_API_MAP,
  BS_API_BONUS_PARTIAL_SCHEMA
} from '../../constants';
import { DoubleNormalizedBsBonusType, MacrosFieldsType } from '../../types';

const BS_API_DATE_FORMAT = 'dd.MM.yyyy HH:mm:ss';

export const getFieldsForMacros = (
  bonus: DoubleNormalizedBsBonusType
): MacrosFieldsType =>
  Object.entries(BONUS_CONTENT_MACRO_TO_API_MAP).reduce(
    (acc, [macrosName, bonusFieldPath]) => {
      const macrosValue = path(bonusFieldPath.split('.'), bonus);

      return {
        [macrosName]: macrosValue,
        ...acc
      };
    },
    {} as MacrosFieldsType
  );

const parseBsBonusDate = (srcDate: string | null, timezone: string) =>
  srcDate != null
    ? DateTime.fromFormat(srcDate, BS_API_DATE_FORMAT, {
        zone: 'UTC'
      }).setZone(timezone)
    : srcDate;

const parseBonusDuration = (srcDuration: number | null) =>
  srcDuration != null
    ? Duration.fromObject({ hours: srcDuration })
    : srcDuration;

export const getMacrosData = (
  bonus: DoubleNormalizedBsBonusType,
  timezone: string
) => {
  const parsedBonusForMacros = mapObjIndexed((value, key) => {
    const type =
      BS_API_BONUS_PARTIAL_SCHEMA[
        key as keyof typeof BS_API_BONUS_PARTIAL_SCHEMA
      ];

    switch (type) {
      case 'datetime':
        return parseBsBonusDate(
          typeof value === 'string' ? value : null,
          timezone
        );
      case 'duration':
        return parseBonusDuration(typeof value === 'number' ? value : null);
      default:
        return value;
    }
  }, bonus) as DoubleNormalizedBsBonusType;

  return getFieldsForMacros(parsedBonusForMacros);
};
