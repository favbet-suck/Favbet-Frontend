import { useEffect } from 'react';

const useMandatoryDepositLimit = () => {
  // dot not remove this hook, it overrides the main hook and prevents the notification from showing
  useEffect(() => {}, []);
};

export default useMandatoryDepositLimit;
