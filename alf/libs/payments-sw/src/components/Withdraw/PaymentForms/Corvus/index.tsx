import { useOtherSettings } from '@namespace/cms';
import { STORE_PROPS, usePaymentsStore } from '../../../../store';
import { WithdrawPaymentForm } from '../../../../types/withdraw';
import { MultipleTokenForm } from './MultipleTokenForm';
import { SingleTokenForm } from './SingleTokenForm';

const { USER_TOKENS } = STORE_PROPS;

export const CorvusPayWithdrawForm: WithdrawPaymentForm = (props) => {
  const userTokens = usePaymentsStore(USER_TOKENS);
  const isMultipleTokens = userTokens?.length > 1;
  const { payments = {} } = useOtherSettings();
  const { singleIBANWithdrawalFlowEnabled } = payments;
  const Form =
    singleIBANWithdrawalFlowEnabled && !isMultipleTokens
      ? SingleTokenForm
      : MultipleTokenForm;

  return <Form {...props} />;
};
