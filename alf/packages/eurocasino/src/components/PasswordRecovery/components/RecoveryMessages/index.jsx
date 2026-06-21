import { useStepperCtxStore } from '@namespace/common';
import ErrorMessage from './components/ErrorMessage';
import SuccessMessage from './components/SuccessMessage';

const RecoveryMessages = ({ header }) => {
  const errorCode = useStepperCtxStore('errorCode');

  if (errorCode) {
    return <ErrorMessage header={header} errorCode={errorCode} />;
  }

  return <SuccessMessage />;
};

export default RecoveryMessages;
