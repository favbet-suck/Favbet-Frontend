import {
  INormalizedSegment,
  SEGMENT_FIELDS,
  SegmentFieldsNames,
  SegmentParsedValue
} from '@namespace/helpers';
import { ALL_VALUE, SEGMENT_TECH_FIELDS } from '../../constants';
import isInList from '../isInList';
import { IUserFilter, UserFilterValue } from '../types';

const handlersMap = {
  [SEGMENT_FIELDS.BALANCE_FROM]: (segmentValue: number, filterValue: number) =>
    filterValue < segmentValue,
  [SEGMENT_FIELDS.BALANCE_TO]: (segmentValue: number, filterValue: number) =>
    filterValue > segmentValue,
  [SEGMENT_FIELDS.USER_GROUP]: (segmentValue: string, filterValue: string) =>
    filterValue !== segmentValue,
  [SEGMENT_FIELDS.REGISTRATION]: (segmentValue: string, filterValue: string) =>
    filterValue !== segmentValue,
  [SEGMENT_FIELDS.VIP]: (segmentValue: string[], filterValue: string[]) =>
    !segmentValue.some((item) => filterValue?.includes(item)),
  [SEGMENT_FIELDS.AFFILIATE_ID]: (
    segmentValue: string[],
    filterValue: string
  ) => !segmentValue.includes(filterValue),
  [SEGMENT_FIELDS.CREATIVE_ID]: (segmentValue: string[], filterValue: string) =>
    !segmentValue.includes(filterValue),
  [SEGMENT_FIELDS.SITE_TRACKER_ID]: (
    segmentValue: string[],
    filterValue: string
  ) => !segmentValue.includes(filterValue),
  [SEGMENT_FIELDS.ANID_ZONE_ID]: (
    segmentValue: string[],
    filterValue: string
  ) => !segmentValue.includes(filterValue),
  [SEGMENT_FIELDS.LANGUAGES]: (
    segmentValue: string[],
    filterValue: string,
    key: typeof SEGMENT_FIELDS.LANGUAGES,
    segment: INormalizedSegment
  ) => isInList(segmentValue, filterValue, key, segment),
  [SEGMENT_FIELDS.COUNTRIES]: (
    segmentValue: string[],
    filterValue: string,
    key: typeof SEGMENT_FIELDS.COUNTRIES,
    segment: INormalizedSegment
  ) => isInList(segmentValue, filterValue, key, segment),
  [SEGMENT_FIELDS.AGE_FROM]: (segmentValue: number, filterValue: number) =>
    filterValue < segmentValue,
  [SEGMENT_FIELDS.AGE_TO]: (segmentValue: number, filterValue: number) =>
    filterValue > segmentValue,
  [SEGMENT_FIELDS.ACCOUNT_VERIFIED]: (
    segmentValue: boolean,
    filterValue: boolean
  ) => filterValue !== segmentValue,
  [SEGMENT_FIELDS.USER_DEPOSITED]: (
    segmentValue: boolean,
    filterValue: boolean
  ) => filterValue !== segmentValue,
  [SEGMENT_FIELDS.GROUP]: (segmentValue: string, filterValue: string) =>
    filterValue !== segmentValue
};

const getNewUserSegments = (
  segments: INormalizedSegment[] = [],
  filter: IUserFilter
) => {
  const allSegmentsNames: string[] = [];
  const userSegmentsNames: string[] = [];
  const newUserSegments = segments.filter((segment) => {
    allSegmentsNames.push(segment?.techFields?.segmentName);
    let isEqual = true;

    for (const [key, value] of Object.entries(segment)) {
      if (key === SEGMENT_TECH_FIELDS.TECH_FIELDS) {
        continue;
      }

      const isNotEqual = handlersMap[key as SegmentFieldsNames] as (
        segmentValue: SegmentParsedValue,
        filterValue: UserFilterValue,
        key: SegmentFieldsNames,
        segment: INormalizedSegment
      ) => boolean;

      if (
        filter[key as SegmentFieldsNames] !== ALL_VALUE && // it needed for special marketing logic, registration, vip fields must be ignored for authorised user
        isNotEqual &&
        isNotEqual(
          value,
          filter[key as SegmentFieldsNames],
          key as SegmentFieldsNames,
          segment
        )
      ) {
        isEqual = false;
        break;
      }
    }

    if (isEqual) {
      userSegmentsNames.push(segment?.techFields?.segmentName);
    }

    return isEqual;
  });

  return { newUserSegments, userSegmentsNames, allSegmentsNames };
};

export default getNewUserSegments;
