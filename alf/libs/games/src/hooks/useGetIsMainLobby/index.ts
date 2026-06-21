import { isEmpty } from 'lodash-es';
import { useGeneralRoutes } from '@namespace/cms';
import { useMatchPath } from '@namespace/router';

export const useGetIsMainLobby = (): boolean => {
  const { lobby } = useGeneralRoutes();

  const match = useMatchPath([lobby], {
    isReturnFullMatch: true
  });

  return !isEmpty(match);
};
