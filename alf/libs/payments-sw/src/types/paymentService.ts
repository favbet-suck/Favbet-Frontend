import { z } from 'zod';
import { limitsShema } from '../api/config/shemas';
import {
  DepositPaymentMethod,
  WithdrawPaymentMethod
} from '../api/config/types';
import { PaymentType } from './common';
import { PaymentMethodId } from './paymentMethodId';

export type Carousel = {
  icon?: string;
  iconDark?: string;
};

export type PaymentOptionSlide = {
  name?: string;
  icon?: string;
  iconDark?: string;
  id?: string | number | PaymentMethodId;
  carousel?: Carousel;
  link?: string;
};

export type Limits = z.infer<typeof limitsShema>;

type Tax = {
  amount?: string;
  type?: string;
};

type Withdrawal = {
  tax?: Tax;
};

type Withdraw = {
  name?: string;
  icon?: string;
  ['icon-dark']?: string;
};

type Deposit = {
  name?: string;
  icon?: string;
  ['icon-dark']?: string;
  tax?: Tax;
};

type PaymentCard = {
  name: string;
  src: string;
  link: string;
};

type Options = {
  accept_info?: string;
  deposit_info?: string;
  affLinkList: unknown[];
  cashdesk_overview_url?: string;
  redirect_link?: string;
  ps_link?: string;
  paymentCards?: PaymentCard[];
};

type Config = {
  easyPayUrl?: string;
  city24Url?: string;
};

type Method = {
  name?: string;
  icon?: string;
  ['icon-dark']?: string;
};

type Methods = Record<string, Method[]>;

export interface ActiveNetwork {
  isDefault: boolean;
  [key: string]: string | boolean;
}

export type CmsPaymentService = {
  currency?: string;
  icon: string;
  name?: string;
  ['icon-dark']?: string;
  carousel?: Carousel;
  isNodePayments?: boolean;
  preset?: number[];
  tax?: Tax;
  // TODO: Decide whether to use only one property (withdrawal or withdraw) for defining the withdraw configuration.
  withdrawal?: Withdrawal;
  withdraw?: Withdraw;
  options?: Options;
  hasInfoMessage?: boolean;
  withoutToken?: boolean;
  config?: Config;
  methods?: Methods;
  deposit?: Deposit;
  cardBIN?: unknown[];
  default?: number;
  isAddTokenRedirectFlowDisabled?: boolean;
  isTabModeEnabled?: boolean;
  supportMail?: string;
  isWithdrawHasDocRequestedNotification?: boolean;
  locationsLink?: string;
  activeNetwork?: ActiveNetwork;
  contactEmail?: string;
  showAdditionalInfoMessage?: boolean;
  isPasswordRequired?: boolean;
};

export type PaymentService<T extends PaymentType | null> = T extends 'deposit'
  ? DepositPaymentMethod & CmsPaymentService
  : WithdrawPaymentMethod & CmsPaymentService;

export type CMSPaymentServicesDescription = Record<string, CmsPaymentService>;
