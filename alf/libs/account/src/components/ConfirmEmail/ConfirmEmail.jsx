import { useEffect, useState } from 'react';
import { Box } from '@alf/uikit';
import { useConfig, useGeneralRoutes } from '@namespace/cms';
import { Loader } from '@namespace/common';
import { useMatchPath } from '@namespace/router';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import { emailConfirmation } from '../../api/emailConfirmation';
import { EmailConfirmation } from '../../common/EmailConfirmation';
import { VERIFICATION_STATUS } from './constants';

import styles from './index.module.css';

const ConfirmEmail = ({ id }) => {
  const { config } = useConfig(id);
  const [emailVerificationStatus, setEmailVerificationStatus] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);
  const { userInfoLoaded } = useUserInfoLoaded();
  const { confirmEmail, games } = useGeneralRoutes();

  const { token } = useMatchPath([`${confirmEmail}/:token`]);

  useEffect(() => {
    if (userInfoLoaded && !emailVerificationStatus) {
      setEmailVerificationStatus(VERIFICATION_STATUS.LOADING);
      emailConfirmation(token)
        .then(({ errorCode }) => {
          if (errorCode) {
            throw errorCode;
          }
          setErrorMessage(null);
          setEmailVerificationStatus(VERIFICATION_STATUS.VERIFICATION_SUCCESS);
        })
        .catch((error) => {
          if (error !== 'pds_-3' && error.errorCode !== 'pds_-3') {
            setErrorMessage(
              `web.confirmEmail.error.${error.errorCode || error}`
            );
          }
          setEmailVerificationStatus(VERIFICATION_STATUS.VERIFICATION_ERROR);
        });
    }
  }, [userInfoLoaded, emailVerificationStatus, token]);

  if (
    !emailVerificationStatus ||
    emailVerificationStatus === VERIFICATION_STATUS.LOADING
  ) {
    return (
      <Box align="center" justify="center" className={styles.wrapper}>
        <Loader />
      </Box>
    );
  }
  return (
    <EmailConfirmation
      title={errorMessage}
      pageConfig={config}
      isSuccessPage={
        emailVerificationStatus === VERIFICATION_STATUS.VERIFICATION_SUCCESS
      }
      path={games}
    />
  );
};

export default ConfirmEmail;
