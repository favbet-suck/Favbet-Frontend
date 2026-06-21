import { path, pipe, prop } from 'ramda';
import { createSelector } from 'reselect';
import { useOtherSettings } from '@namespace/cms/src/storeSettings';
import { USER_ROLES } from '../../../constants';
import { useUserSelector } from '../../store';
import { selectMainDocument } from '../mainDocument';

export const selectIsFreeToPlayUser = (
  isFreeToPlayWithoutVerifiedDocs,
  isMoreStrictVerification
) =>
  createSelector(
    pipe(selectMainDocument(), prop('verified')),
    prop('role'),
    path(['accountStatuses', 'isSuspendedUser']),
    path(['accountStatuses', 'isAddictedUser']),
    path(['accountStatuses', 'isAdditionalInformationRequired']),
    path(['accountStatuses', 'isNeedSetupLimits']),
    path(['accountStatuses', 'isPassportInVerification']),
    (
      verified,
      role,
      isSuspendedUser,
      isAddictedUser,
      isAdditionalInformationRequired,
      isNeedSetupLimits,
      isPassportInVerification
    ) => {
      if (role === USER_ROLES.GUEST) {
        return true;
      }

      const isStandardVerificationOk =
        !(isSuspendedUser || isAddictedUser) &&
        Boolean(verified || isFreeToPlayWithoutVerifiedDocs);

      const isMoreStrictVerificationOk = isMoreStrictVerification
        ? !isAdditionalInformationRequired &&
          !isNeedSetupLimits &&
          !isPassportInVerification
        : true;

      return isStandardVerificationOk && isMoreStrictVerificationOk;
    }
  );

export const useIsFreeToPlayUser = () => {
  const {
    isFreeToPlayWithoutVerifiedDocs = true,
    isMoreStrictVerification = false
  } = useOtherSettings();

  return useUserSelector(selectIsFreeToPlayUser, [
    isFreeToPlayWithoutVerifiedDocs,
    isMoreStrictVerification
  ]);
};
