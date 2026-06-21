import { useCallback, useMemo } from 'react';
import clsx from 'clsx';
import { AText, Checkbox } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { LocalizedLink } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { useTournament } from '@namespace/sports/src/store';
import { ServiceId } from '@namespace/sports/src/store/types';

import styles from './index.module.css';

export const TournamentItem = ({
  tournamentId,
  serviceId,
  selectedTournamentsIds,
  sportSlug,
  categoryUrl,
  baseTournamentsUrl,
  onClick
}: {
  tournamentId: number;
  serviceId: ServiceId;
  selectedTournamentsIds: number[];
  sportSlug: string;
  categoryUrl: string;
  baseTournamentsUrl?: string;
  onClick?: (tournamentId: number) => void;
}) => {
  const { preMatchTournament, preMatchFilter } = useGeneralRoutes();
  const { tournamentName } = useTournament(tournamentId, serviceId);
  const { push } = useHistory();
  const { isDesktop } = useDeviceStore();

  const preMatchTournamentUrl = useMemo(() => {
    if (baseTournamentsUrl) {
      return `${baseTournamentsUrl}/${tournamentId}`;
    }

    if (isDesktop) {
      return `${preMatchTournament}/${sportSlug}/${tournamentId}`;
    }

    return `${categoryUrl}/?tournament=${tournamentId}`;
  }, [
    baseTournamentsUrl,
    categoryUrl,
    isDesktop,
    preMatchTournament,
    sportSlug,
    tournamentId
  ]);

  const isActiveTournament = useMemo(
    () => selectedTournamentsIds.includes(tournamentId),
    [selectedTournamentsIds, tournamentId]
  );

  const onLinkClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      onClick?.(tournamentId);

      if (selectedTournamentsIds.length === 0) {
        return;
      }

      if (
        selectedTournamentsIds.length === 1 &&
        selectedTournamentsIds.includes(tournamentId)
      ) {
        e.preventDefault();
        push(categoryUrl);
        return;
      }

      if (!isDesktop) {
        return;
      }

      e.preventDefault();

      const tournaments = isActiveTournament
        ? selectedTournamentsIds.filter((id) => id !== tournamentId)
        : [...selectedTournamentsIds, tournamentId];

      if (tournaments.length > 1) {
        push(
          `${preMatchFilter}/${sportSlug}/?${tournaments
            .map((id) => `${encodeURIComponent('tournaments[]')}=${id}`)
            .join('&')}`
        );

        return;
      }

      push(`${preMatchTournament}/${sportSlug}/${tournaments[0]}`);
    },
    [
      isActiveTournament,
      preMatchFilter,
      preMatchTournament,
      push,
      selectedTournamentsIds,
      sportSlug,
      tournamentId,
      onClick,
      categoryUrl,
      isDesktop
    ]
  );

  return (
    <LocalizedLink
      to={preMatchTournamentUrl}
      className={clsx(styles.tournamentItem, {
        [styles.activeTournament]: isActiveTournament
      })}
      onClick={onLinkClick}
    >
      <AText breed="R" size="s">
        {tournamentName}
      </AText>
      <Checkbox
        classNames={{ checkboxClassName: styles.checkbox }}
        checked={isActiveTournament}
      />
    </LocalizedLink>
  );
};
