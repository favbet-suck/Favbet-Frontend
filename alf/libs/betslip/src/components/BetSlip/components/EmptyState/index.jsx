import { PrivateContent } from '@namespace/auth';
import EmptyBetSlip from '../EmptyBetSlip';
import NewCustomer from '../NewCustomer';

const EmptyState = ({
  isAuthenticationRequired,
  textEmptyMessage,
  additionalMessage,
  isPreorderOnly
}) =>
  isAuthenticationRequired ? (
    <PrivateContent fallback={<NewCustomer isPreorderOnly={isPreorderOnly} />}>
      <EmptyBetSlip
        text={textEmptyMessage}
        additionalText={additionalMessage}
      />
    </PrivateContent>
  ) : (
    <EmptyBetSlip text={textEmptyMessage} additionalText={additionalMessage} />
  );

export default EmptyState;
