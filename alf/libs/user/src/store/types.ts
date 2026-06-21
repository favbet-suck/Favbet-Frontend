/* eslint-disable @typescript-eslint/no-explicit-any */

export type Document = {
  verified?: boolean;
  status?: string;
};

// TODO
export type UserState = {
  id: number;
  role: string;
  activeWallet?: {
    baseBalance?: number;
    bonusBalance?: number | null;
    currency?: string;
    deposit?: number | null;
  };
  wallets: {
    walletId: number | string;
    accountName: string;
  }[];
  feWallets?: {
    walletId: number | string;
  }[];
  userOptions: {
    sourceOfNotifications: string[];
    quickbet: boolean;
    reverificationDueDate?: number;
  };
  isDefaultRegisteredUser: boolean;
  settings: {
    verified?: boolean;
    status?: string;
    lineViewType: string;
    bTag: {
      affiliateId?: string;
      creativeId?: string;
      trackerId?: string;
      zoneId?: string;
    };
  };
  documents?: Document[];
  countOfSuccessfulDeposits: number;
  vipStatus?: string[];
  dateOfBirth?: string;
  userInfoLoaded: boolean;
  isPasswordDefined?: boolean;
} & {
  [key: string]: UserState | any;
};
