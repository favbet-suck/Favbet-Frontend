import { DateTime } from 'luxon';
import { AMPLITUDE_VIP_STATUSES } from '../constants';

export type AmplitudeAttributes = {
  [key: string]: string | number | boolean;
};

export type AdditionalRoutes = Record<string, string | string[]>;

export type LogAmplitudeParams = {
  actionName: string;
  attributes?: AmplitudeAttributes;
  isMatchPath?: boolean;
  isMatchSection?: boolean;
  additionalRoutes?: AdditionalRoutes;
};

/* TODO: update to type User from libs/user */
export type User = {
  title: string;
  vipStatus?: string[];
  dateOfBirth?: string;
  id: number;
  bTag?: string;
};

export type DateHelper = {
  getDateTime: (params: { date: string }) => DateTime;
};

export type AmplitudeVipStatusKeys = keyof typeof AMPLITUDE_VIP_STATUSES;

export type AutocaptureOptions = {
  attribution: boolean;
  pageViews: boolean;
  sessions: boolean;
  formInteractions: boolean;
  fileDownloads: boolean;
  elementInteractions: boolean;
};

export type ParsedBTag = {
  trackerId?: string;
  creativeId?: string;
  zoneId?: string;
  affiliateId?: string;
};
