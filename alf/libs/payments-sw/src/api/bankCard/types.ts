import { Camelized } from 'humps';
import { z } from 'zod';
import {
  cardShema,
  cardStatusShema,
  deleteBankCardResponseDataShema,
  getAllCardsResponseDataShema,
  putCVVToCacheResponseDataShema,
  saveBankCardResponseShema
} from './shemas';

export type GetAllCardsParams = {
  userId: number;
  intent?: string;
};

export type SaveBankCardParams = {
  service_id: number;
  exp_month: string;
  exp_year: string;
  description: string;
  card_hash?: string;
  card_holder_name?: string;
  card_number?: string;
};

export type PutCVVToCacheParams = {
  accountingId: number;
  cvv: string;
  ssid?: string | null;
  userId: number;
  cardHash?: string;
};

export type Pan = {
  type: 'pan';
  card_hash: string;
};

export type PanToken = {
  type: 'pan_token';
  account_id: string;
};

export type Wallet = {
  type: 'wallet';
  card_number: string;
};

export type DeleteBankCardParams = Pan | PanToken | Wallet;

export type GetAllCardsResponseData = z.infer<
  typeof getAllCardsResponseDataShema
>;

export type SaveBankCardResponse = z.infer<typeof saveBankCardResponseShema>;

export type SaveBankCardResponseData = {
  response: SaveBankCardResponse;
};

export type PutCVVToCacheResponseData = z.infer<
  typeof putCVVToCacheResponseDataShema
>;

export type DeleteBankCardResponseData = z.infer<
  typeof deleteBankCardResponseDataShema
>;

export type Card = Camelized<z.infer<typeof cardShema>> & {
  hasNtf?: boolean;
};

export type CardStatus = Camelized<z.infer<typeof cardStatusShema>>;
