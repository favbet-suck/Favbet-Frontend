import { useState } from 'react';
import { useLocation } from '@namespace/i18n';
import { useHistory, useSearchParams } from '@namespace/router';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import { useGamesData, useGetPagination } from '../../../store';
import type { CasinoTypeUnion } from '../../../types';
import { useGetFeedName } from '../../useGetFeedName';

type PlexPaginationCommonData = {
  casinoType: CasinoTypeUnion;
  pageProp?: number;
  isURLPagination?: boolean;
};

export const useGetPlexPaginationCommonData = ({
  casinoType,
  pageProp,
  isURLPagination
}: PlexPaginationCommonData) => {
  const gamesData = useGamesData();
  const { page } = useSearchParams();
  const feedName = useGetFeedName(casinoType);
  const plexPagination = useGetPagination();
  const { userInfoLoaded } = useUserInfoLoaded();
  const { replace } = useHistory();
  const { pathname } = useLocation();

  const formattedPageFromUrl = page ? Number(page) : 1;

  const setPageToURL = (newPage: number) => {
    replace(`${pathname}?page=${newPage}`);
  };

  const [pageFromState, setPageFromState] = useState(1);

  return {
    gamesData,
    feedName,
    plexPagination,
    userInfoLoaded,
    formattedPage:
      pageProp || isURLPagination ? formattedPageFromUrl : pageFromState,
    setPage: isURLPagination ? setPageToURL : setPageFromState
  };
};
