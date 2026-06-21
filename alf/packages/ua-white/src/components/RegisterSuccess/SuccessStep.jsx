import { Box } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { clearRedirectAction } from '@namespace/common';
import {
  getSessionStorageValue,
  SESSION_STORAGE_KEYS
} from '@namespace/helpers';
import { SetLimitForm, useOnSaveLimits } from '@namespace/responsible-gambling';
import { useHistory } from '@namespace/router';
import Alternative from './Alternative';
import Header from './Header';

import styles from './index.module.css';

const SuccessStep = () => {
  const { push } = useHistory();
  const { onSaveLimits } = useOnSaveLimits();
  const { deposit, home, register } = useGeneralRoutes();

  const handleSubmitSuccess = async (data) => {
    await onSaveLimits(data);
    const prevPathname = getSessionStorageValue(
      SESSION_STORAGE_KEYS.PREV_PATHNAME,
      ''
    );
    clearRedirectAction();

    const isRegistrationFlow = prevPathname?.includes(register);
    const redirectURL = isRegistrationFlow ? deposit : home;

    push(redirectURL);
  };

  return (
    <Box direction="column" className={styles.wrapper} gap="ms" padding="m">
      <Header />
      <SetLimitForm onSubmit={handleSubmitSuccess} />
      <Alternative />
    </Box>
  );
};

export default SuccessStep;
