import { useEffect } from 'react';
import { isNumber } from 'lodash-es';
import { useStepperCtxStore } from '@namespace/common';
import { scrollTo } from '@namespace/helpers';
import RecoveryMessages from '../RecoveryMessages';
import { AttemptsExceeded } from './components/AttemptsExceeded';

export const ErrorScreen = ({ header }) => {
  const errorCode = useStepperCtxStore('errorCode');

  const isEmailRecoveryError = isNumber(errorCode);

  const [parsedErrorCode] = isEmailRecoveryError
    ? ['', '']
    : String(errorCode || '').split(':');

  useEffect(() => {
    scrollTo();
  }, []);

  if (parsedErrorCode === 'pds_1805') {
    return <AttemptsExceeded />;
  }

  return <RecoveryMessages header={header} />;
};
