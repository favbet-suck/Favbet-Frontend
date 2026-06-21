import { getThemesComponent } from '@namespace/themes';
import { DepositPaymentForm } from '../../../../types/depositPaymentForm';
import { DigitalMethodsForm as DefaultDigitalMethodsForm } from './index';

export const DigitalMethodsForm: DepositPaymentForm = getThemesComponent(
  DefaultDigitalMethodsForm,
  'DigitalMethodsForm'
);
