import { useMemo } from 'react';
import { useGeneralRoutes } from '@namespace/cms';
import { getPathToSports } from '@namespace/helpers';
import { getSportIcon } from '@namespace/icons2';
import { usePopularSports } from '@namespace/sports/src/store';

export const usePreparePopularSports = () => {
  const popularSports = usePopularSports();

  const { preMatchSport, cyberSport } = useGeneralRoutes();

  return useMemo(
    () =>
      popularSports.map(({ sportName, sportSlug, sportId }) => {
        const logo = getSportIcon(sportId);
        const link = getPathToSports(
          `${preMatchSport}/${sportSlug}`,
          cyberSport,
          sportId
        );

        return { logo, link, id: sportId, title: sportName };
      }),
    [popularSports, preMatchSport, cyberSport]
  );
};
