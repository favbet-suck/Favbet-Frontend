import { PanKeeperForm } from '@namespace/pankeeper';
import { VoucherCodeField } from '../components/Deposit/PaymentForms/Abon/VoucherCodeField';
import { CardHolderNameField } from '../components/Deposit/PaymentForms/BC/components/CardHolderNameField';

export const PAYMENT_SYSTEMS_FORM_COMPONENTS_TYPES = {
  PAN_KEEPER_FORM: 'pan-keeper',
  VOUCHER_CODE: 'voucher-code',
  CARD_HOLDER_NAME: 'card-holder-name'
};

export const PAYMENT_SYSTEMS_COMPONENTS_MAP = {
  [PAYMENT_SYSTEMS_FORM_COMPONENTS_TYPES.PAN_KEEPER_FORM]: PanKeeperForm,
  [PAYMENT_SYSTEMS_FORM_COMPONENTS_TYPES.VOUCHER_CODE]: VoucherCodeField,
  [PAYMENT_SYSTEMS_FORM_COMPONENTS_TYPES.CARD_HOLDER_NAME]: CardHolderNameField
};
