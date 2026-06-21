import { useCallback } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { useHistory, useNavigate } from '@namespace/router';
import { useGetGameGoBackPathV2 } from '../useGetGameGoBackPathV2';

export const useGetGameGoBackV2 = (
  casinoLobbyUrl: string,
  providerServiceId: string
): (() => void) => {
  const { push } = useHistory();
  const navigate = useNavigate();
  const { hasHistory } = useGetGameGoBackPathV2(casinoLobbyUrl);
  const { casinoProvidersWithBackToLobbyOnly } = useOtherSettings();

  const goBack = useCallback(() => {
    if (
      casinoProvidersWithBackToLobbyOnly.includes(providerServiceId) ||
      !hasHistory
    ) {
      push(casinoLobbyUrl);
    } else {
      navigate(-1);
    }
  }, [
    casinoProvidersWithBackToLobbyOnly,
    providerServiceId,
    hasHistory,
    navigate,
    push,
    casinoLobbyUrl
  ]);

  return goBack;
};
