import { INormalizedSegment } from '@namespace/helpers';

/* TODO: update to type User from libs/user */
export interface IUser {
  role: string;
  activeWallet?: {
    deposit?: string;
  };
  isDefaultRegisteredUser: true;
  settings: {
    verified: boolean;
    status: string;
    lineViewType: string;
    bTag: {
      affiliateId: string;
      creativeId: string;
      trackerId: string;
      zoneId: string;
    };
  };
  documents: {
    verified: boolean;
    status: string;
  }[];
  countOfSuccessfulDeposits: number;
  vipStatus: string[];
  dateOfBirth: string;
}

export interface ISiteSettings {
  userSegments: INormalizedSegment[];
}
