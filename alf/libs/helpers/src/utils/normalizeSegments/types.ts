import { ALL_VALUE, SEGMENT_FIELDS } from '../../constants';

export type SegmentFieldsNames =
  (typeof SEGMENT_FIELDS)[keyof typeof SEGMENT_FIELDS];

export type SegmentValue =
  | string
  | number
  | boolean
  | string[]
  | null
  | undefined;
export type SegmentParsedValue = string | number | string[] | boolean;

export interface ISegment {
  id?: string;
  segmentName: string;
  showForLanguages?: string;
  showForCountries?: string;
  languages?: string[];
  countries?: string[];
  ageFrom?: number | null;
  ageTo?: number | null;
  vip?: string[];
  userDeposited?: string | null;
  balanceFrom?: number | null;
  balanceTo?: number | null;
  group?: string | null;
  accountVerified?: boolean | null;
  betsOn?: string[];
  siteTrackerID?: string | null;
  creativeID?: string | null;
  anidZoneID?: string | null;
  affiliateID?: string | null;
  registration?: string | null;
  [key: string]: unknown; // Additional dynamic fields
}

export interface INormalizedSegment {
  techFields: {
    segmentName: string;
    id?: string | undefined;
    showForLanguages?: string | undefined;
    showForCountries?: string | undefined;
  };
  balanceFrom?: number;
  balanceTo?: number;
  userGroup?: string;
  registration?: string;
  vip?: string[];
  affiliateID?: string[];
  creativeID?: string[];
  siteTrackerID?: string[];
  anidZoneID?: string[];
  languages?: string[];
  countries?: string[];
  ageFrom?: number;
  ageTo?: number;
  accountVerified?: boolean;
  userDeposited?: string;
  group?: string | undefined;
  // [key: string]: unknown; // TODO: getting error without this line, need to investigate.
}

export type ParserFunction = (
  segmentValue: SegmentValue,
  segment: ISegment
) => SegmentParsedValue | typeof ALL_VALUE;
