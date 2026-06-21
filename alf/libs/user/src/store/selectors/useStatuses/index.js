import { useUserStore } from '../../store';

// TODO Refactor. This hook looks very wrong. We receive actual "isNotVerified" (NOT_VERIFIED) field from BE and have mapping for it in USER_STATUSES_REMAP.NOT_VERIFIED. This hook was created as part of loop deps task. This specific "isNotVerified" flag should be investigated into and either moved to separate selector or removed in favor of innate field from BE.
export const useStatuses = () => {
  const accountStatuses = useUserStore('accountStatuses');

  const {
    isPassportInVerification,
    isAdditionalInformationRequired,
    isPassportVerifiedByRisk
  } = accountStatuses;

  const isNotVerified =
    !isPassportInVerification &&
    !isAdditionalInformationRequired &&
    !isPassportVerifiedByRisk;

  // no reference stability because the whole hook is wrong
  return {
    ...accountStatuses,
    isNotVerified
  };
};
