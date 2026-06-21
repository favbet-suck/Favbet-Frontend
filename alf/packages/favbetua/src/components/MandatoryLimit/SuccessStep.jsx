import { useMemo } from 'react';
import { Box } from '@alf/uikit';
import { DOCUMENT_STATUSES, useStatuses } from '@namespace/account';
import {
  useGeneralRoutes,
  useOtherSettings,
  useResponsibleGamblingV2
} from '@namespace/cms';
import { clearRedirectAction } from '@namespace/common';
import {
  ResponsibleGamblingV2Form,
  SetLimitForm,
  useOnSaveLimits
} from '@namespace/responsible-gambling';
import { useHistory } from '@namespace/router';
import { userActions } from '@namespace/user/src/store';
import Alternate from './Alternative';
import Header from './Header';

import styles from './index.module.css';

const { SET_ACCOUNT_STATUSES } = userActions;

const SuccessStep = () => {
  const { push } = useHistory();
  const { onSaveLimits } = useOnSaveLimits();
  const { fundsBonusList, profileDocuments, deposit } = useGeneralRoutes();
  const { documentStatusFormatStatus } = useStatuses();
  const { isResponsibleGamblingV2 } = useResponsibleGamblingV2();
  const { registration } = useOtherSettings();
  const { navigateBalanceOnCompletion } = registration ?? {};

  const successNotificationMessages = useMemo(
    () => ({
      [deposit]: 'web.notification.responsiblegambling.limitset.indeposit',
      [profileDocuments]:
        'web.notification.responsiblegambling.limitset.inprofile',
      [fundsBonusList]:
        'web.notification.responsiblegambling.limitset.inbonuses'
    }),
    [deposit, fundsBonusList, profileDocuments]
  );

  const handleSubmitSuccess = async (data) => {
    SET_ACCOUNT_STATUSES([
      {
        alias: 'need_setup_limits',
        value: false
      }
    ]);

    const redirectURLForVerifiedUser = navigateBalanceOnCompletion
      ? fundsBonusList
      : deposit;

    const redirectURL =
      documentStatusFormatStatus === DOCUMENT_STATUSES.VERIFIED
        ? redirectURLForVerifiedUser
        : profileDocuments;

    const successNotificationMessage = successNotificationMessages[redirectURL];

    await onSaveLimits(data, successNotificationMessage);

    clearRedirectAction();

    push(redirectURL);
  };

  return (
    <Box direction="column" className={styles.wrapper} gap="ms" padding="m">
      {!isResponsibleGamblingV2 ? (
        <>
          <Header />

          <SetLimitForm
            onSubmit={handleSubmitSuccess}
            inputSize="m"
            buttonSize="xl"
            currencyClassName={styles.currencyClassName}
            isNextButton={true}
          />
        </>
      ) : (
        <ResponsibleGamblingV2Form onSubmit={handleSubmitSuccess} />
      )}

      <Alternate />
    </Box>
  );
};

export default SuccessStep;
