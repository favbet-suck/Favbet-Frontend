import { Disclaimer } from '../../common/Disclaimer';
import { FiatMethods } from '../../common/FiatMethods';
import { HelpText } from '../../common/HelpText';
import { ProviderSelect } from '../../common/ProviderSelect';
import { RampAmount } from '../../common/RampAmount';

export const RAMP_FORM_COMPONENTS_TYPES = {
  RAMP_AMOUNT: 'ramp-amount',
  PROVIDER_SELECT: 'provider-select',
  DISCLAIMER: 'disclaimer'
};

export const BUY_CRYPTO_FORM_COMPONENTS_TYPES = {
  FORM_HELP_TEXT: 'buy-crypto-form-help-text',
  FIAT_METHODS: 'fiat-methods'
};

export const localFormComponentsTypes = {
  [RAMP_FORM_COMPONENTS_TYPES.RAMP_AMOUNT]: RampAmount,
  [RAMP_FORM_COMPONENTS_TYPES.PROVIDER_SELECT]: ProviderSelect,
  [RAMP_FORM_COMPONENTS_TYPES.DISCLAIMER]: Disclaimer,
  [BUY_CRYPTO_FORM_COMPONENTS_TYPES.FORM_HELP_TEXT]: HelpText,
  [BUY_CRYPTO_FORM_COMPONENTS_TYPES.FIAT_METHODS]: FiatMethods
};

export const FIAT_METHOD_TYPE = {
  DEPOSIT: 'deposit',
  WITHDRAW: 'withdraw'
};

export const FIAT_DEPOSIT_FULL_REDIRECT_METHODS = [
  'APPLEPAY',
  'GOOGLEPAY',
  'OPENBANKING',
  'PIX',
  'INTERAC',
  'SEPA',
  'SOFORT',
  'BLIK'
];

export const DEPOSIT_PAYMENT_TYPES = {
  CRYPTO: 'crypto',
  FIAT: 'fiat'
};
