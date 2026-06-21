import { isEmpty } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';
import { useMatchPath } from '@namespace/router';
import { CasinoTypeUnion } from '../../types';
import { useGetLobbyPageUrl } from '../useGetLobbyPageUrl';

export const useGetIsLobbyPage = (casinoType: CasinoTypeUnion) => {
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const { pathsAliases } = useOtherSettings();

  const paths = [lobbyPageUrl];
  if (pathsAliases?.['/'] === lobbyPageUrl) {
    paths.push('/');
  }

  const isLobby = !isEmpty(
    useMatchPath(paths, {
      isReturnFullMatch: true
    })
  );

  return isLobby;
};
