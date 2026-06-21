import { Box } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useGetPaymentConfigSWRequest } from '@namespace/payments-sw';
import { SetLimitForm, useOnSaveLimits } from '@namespace/responsible-gambling';
import type { SaveLimitsArgs } from '@namespace/responsible-gambling/src/components/GamingActivity/types';
import { useHistory } from '@namespace/router';
import Header from './Header';

import styles from './index.module.css';

const MandatoryLimitStep = () => {
  const { push } = useHistory();
  const { onSaveLimits } = useOnSaveLimits();
  const { deposit } = useGeneralRoutes();

  const getConfig = useGetPaymentConfigSWRequest();

  const handleSubmitSuccess = async (data: SaveLimitsArgs) => {
    await onSaveLimits(data);

    getConfig();
    push(deposit);
  };

  return (
    <Box direction="column" className={styles.wrapper} gap="ms" padding="m">
      <Header />
      <SetLimitForm
        onSubmit={handleSubmitSuccess}
        inputSize="m"
        buttonSize="xl"
        currencyClassName={styles.currencyClassName}
        isNextButton={true}
      />
    </Box>
  );
};

export default MandatoryLimitStep;
