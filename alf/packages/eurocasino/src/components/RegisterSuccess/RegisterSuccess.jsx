import { useCallback, useEffect } from 'react';
import { Box } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { GuestContent } from '@namespace/auth';
import {
  getBsActiveDepositBonuses,
  selectBonusSystemBonus
} from '@namespace/bonuses';
import { useConfig, useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { clearRedirectAction, Loader } from '@namespace/common';
import { useHistory } from '@namespace/router';
import PrivateContentLoader from '@namespace/user/src/common/PrivateContentLoader';
import { useUserInfoLoaded } from '@namespace/user/src/store/selectors/userInfoLoaded'; // TODO: likely need to change import
import { REGISTER_STEP_TYPES } from './constants';

import styles from './index.module.css';

// user doesn't always have bonuses already on this stage because of possible delays on BE side.
// so if bonus is not auto selected here - it's gonna be auto selected on deposit page (see useAutoSelectPostRegBonus hook)
const trySelectBonusSystemBonusByCampaignId = async (campaignId) => {
  const { campaigns } = await getBsActiveDepositBonuses();
  const matchingBonus = campaigns?.find(
    (bonus) => Number(bonus.campaignId) === Number(campaignId)
  );

  if (matchingBonus?.bonusId) {
    await selectBonusSystemBonus({ bonusId: matchingBonus.bonusId });
  }

  return matchingBonus;
};

const Success = ({ replenishBalanceLink, depositRedirectConfig }) => {
  const { push } = useHistory();
  const { createWallet } = useGeneralRoutes();
  const { userInfoLoaded } = useUserInfoLoaded();
  const { postRegBonusAutoSelectConfig = {} } = useOtherSettings();
  const { isEnabled: isPostRegBonusAutoSelectEnabled, bonusCampaignId } =
    postRegBonusAutoSelectConfig;

  useEffect(() => {
    if (!userInfoLoaded || !depositRedirectConfig?.isNeedDepRedirect) {
      return () => {};
    }

    let timeoutId;

    const timeoutDelay = depositRedirectConfig?.redirectDelay || 3000;
    const redirectPath =
      replenishBalanceLink || `${createWallet}?isAfterRegistration=true`;

    if (isPostRegBonusAutoSelectEnabled) {
      (async () => {
        const matchingBonus =
          await trySelectBonusSystemBonusByCampaignId(bonusCampaignId);

        const delay = matchingBonus?.bonusId ? 0 : timeoutDelay;

        timeoutId = setTimeout(() => {
          push(redirectPath);
        }, delay);
      })();
    } else {
      timeoutId = setTimeout(() => {
        push(redirectPath);
      }, timeoutDelay);
    }

    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [
    depositRedirectConfig,
    userInfoLoaded,
    isPostRegBonusAutoSelectEnabled,
    bonusCampaignId,
    replenishBalanceLink,
    createWallet,
    push
  ]);

  return (
    <PrivateContentLoader>
      <Box
        direction="column"
        justify="center"
        align="center"
        className={styles.wrapper}
        data-role="register-success-screen"
      >
        <Box direction="column" align="center" className={styles.loaderWrapper}>
          <Loader />
        </Box>
      </Box>
    </PrivateContentLoader>
  );
};

const RegisterSuccess = ({ id }) => {
  const { push } = useHistory();
  const { config } = useConfig(id);
  const {
    needHelpText,
    isShowNeedHelp,
    isShowSupport = true,
    isWithCloseButton = true,
    isNeedPSIcons = true,
    hideNeedHelpLabel = false
  } = config;
  const { home } = useGeneralRoutes();
  const defaultSteps = [
    {
      type: REGISTER_STEP_TYPES.SUCCESS,
      config
    }
  ];

  const onClose = useCallback(() => {
    const redirectURL = clearRedirectAction();
    push(redirectURL || home);
  }, [home]);

  useEffect(() => logAction(LOG_ACTIONS.REGISTRATION_SUCCESS_SCREEN), []);

  return (
    <GuestContent
      config={{
        hideNeedHelpLabel,
        isShowSupport,
        isShowNeedHelp,
        isNeedPSIcons,
        isWithCloseButton,
        needHelpText,
        isShowStepLine: false,
        isShowStepLineOnSuccess: false,
        steps: defaultSteps
      }}
      componentsMap={{ [REGISTER_STEP_TYPES.SUCCESS]: Success }}
      onClose={onClose}
      data-role="register-success-page"
      classNames={{ stepperWrapperClassName: styles.stepperWrapperClassName }}
    />
  );
};

export default RegisterSuccess;
