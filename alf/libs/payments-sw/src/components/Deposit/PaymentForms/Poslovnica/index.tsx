import { PaymentFormWrapper } from '../../../../common/PaymentFormWrapper';
import { InfoMsg } from './InfoMsg';

export const PoslovnicaDepositForm = () => {
  return <PaymentFormWrapper customInfoComp={InfoMsg} />;
};
