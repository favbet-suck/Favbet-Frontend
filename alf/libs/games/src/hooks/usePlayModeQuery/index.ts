import { formatAsUriParameters } from '@namespace/helpers';
import { useLocation } from '@namespace/i18n';
import { useHistory, useSearchParams } from '@namespace/router';
import { DEMO_MODE } from '../../constants';
import { GameModeUnion } from '../../types';

export const usePlayModeQuery = () => {
  const { replace } = useHistory();
  const { pathname } = useLocation();
  const searchParams = useSearchParams();

  return (mode: GameModeUnion) => {
    const currentPlayMode = searchParams.playMode || DEMO_MODE;

    if (currentPlayMode === mode) {
      return;
    }

    const params = { ...searchParams };

    if (mode === DEMO_MODE) {
      delete params.playMode;
    } else {
      params.playMode = mode;
    }

    const query = formatAsUriParameters(params);
    const newUrl = query ? `${pathname}?${query}` : pathname;
    replace(newUrl);
  };
};
