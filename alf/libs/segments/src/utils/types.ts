import { ALL_VALUE } from '../constants';

export interface IUserFilter {
  userGroup?: string;
  ageFrom?: number | typeof ALL_VALUE;
  ageTo?: number | typeof ALL_VALUE;
  accountVerified?: boolean | typeof ALL_VALUE;
  registration?: string | typeof ALL_VALUE;
  balanceFrom?: number | typeof ALL_VALUE;
  balanceTo?: number | typeof ALL_VALUE;
  vip?: string[] | typeof ALL_VALUE;
  affiliateID?: string;
  creativeID?: string;
  siteTrackerID?: string;
  anidZoneID?: string;
  languages?: string;
  countries?: string;
  userDeposited?: string;
  group?: string | undefined;
}

export type UserFilterValue = string | number | string[] | boolean | undefined;
