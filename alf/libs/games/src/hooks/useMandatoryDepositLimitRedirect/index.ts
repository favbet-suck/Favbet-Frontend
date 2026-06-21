import { useEffect, useState } from 'react';
import { useStatuses } from '@namespace/account';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { useHistory, useSearchParams } from '@namespace/router';
import { useIsFreeToPlayUser } from '@namespace/user/src/store';
import { REAL_MODE } from '../../constants';

const useMandatoryDepositLimitRedirect = (props?: { playMode?: string }) => {
  const { playMode: playModeProp } = props ?? {};

  const [isChecking, setIsChecking] = useState(true);
  const { isNeedSetupLimits } = useStatuses();
  const isFreeToPlayUser = useIsFreeToPlayUser();
  const { push } = useHistory();
  const { playMode: defaultPlayMode }: { playMode: string } = useSearchParams();
  const { mandatoryLimitGame } = useGeneralRoutes();

  const playMode = playModeProp ?? defaultPlayMode;
  const { isVerificationBeforeLimitFlow, disableMandatoryLimit = false } =
    useOtherSettings();
  const isRealGame = playMode === REAL_MODE;

  useEffect(() => {
    if (
      !isRealGame ||
      !isNeedSetupLimits ||
      (!isFreeToPlayUser && isVerificationBeforeLimitFlow) ||
      disableMandatoryLimit
    ) {
      return setIsChecking(false);
    }

    return push(mandatoryLimitGame);
  }, [
    isNeedSetupLimits,
    push,
    mandatoryLimitGame,
    isRealGame,
    isVerificationBeforeLimitFlow,
    isFreeToPlayUser
  ]);

  return {
    isCheckingRestrictions: isChecking
  };
};

export default useMandatoryDepositLimitRedirect;
