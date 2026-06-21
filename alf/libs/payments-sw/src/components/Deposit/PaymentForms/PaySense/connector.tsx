import { getThemesComponent } from '@namespace/themes';
import { DepositPaymentForm } from '../../../../types/depositPaymentForm';
import { PaySenseDepositForm as DefaultPaySenseDepositForm } from './index';

export const PaySenseDepositForm: DepositPaymentForm = getThemesComponent(
  DefaultPaySenseDepositForm,
  'PaySenseDepositForm'
);
