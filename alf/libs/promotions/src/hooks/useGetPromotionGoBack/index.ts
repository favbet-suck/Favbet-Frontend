import { useCallback } from 'react';
import { matchPath } from 'react-router';
import { isEmpty } from 'lodash-es';
import { useGeneralRoutes } from '@namespace/cms';
import {
  getSessionStorageValue,
  SESSION_STORAGE_KEYS
} from '@namespace/helpers';
import { useLocation } from '@namespace/i18n';
import { useHistory, useSearchParams } from '@namespace/router';

export const useGetPromotionGoBack = (
  activePromoType: string,
  opts: { isUseGoBack?: boolean } = {}
) => {
  const prevPathname = getSessionStorageValue(
    SESSION_STORAGE_KEYS.PREV_PATHNAME,
    ''
  );
  const { backTo } = useSearchParams();
  const { push, goBack } = useHistory();
  const { promotions, login, games, gamePreview } = useGeneralRoutes();
  const { pathname } = useLocation();
  const isPrevCasinoGamePage = !isEmpty(
    matchPath(
      { path: `${games}${gamePreview}/:providerId/:gameId`, end: false },
      prevPathname
    )
  );

  const isPrevLoginPage = !isEmpty(matchPath({ path: login }, prevPathname));

  const promotionsCategory = `${promotions}/${activePromoType}`;

  return useCallback(() => {
    if (backTo) {
      push(backTo);

      return;
    }

    // ideally always need to use goBack.
    // "push" was added as a fix for specific locale change case (see BTB-4352) which seems to be relevant only for ua13 for now
    if (
      prevPathname &&
      !isPrevLoginPage &&
      prevPathname !== pathname &&
      !isPrevCasinoGamePage
    ) {
      if (opts?.isUseGoBack) {
        goBack();
      } else {
        push(prevPathname);
      }

      return;
    }

    push(promotionsCategory);
  }, [
    backTo,
    prevPathname,
    isPrevLoginPage,
    pathname,
    push,
    promotionsCategory,
    isPrevCasinoGamePage,
    opts?.isUseGoBack,
    goBack
  ]);
};
