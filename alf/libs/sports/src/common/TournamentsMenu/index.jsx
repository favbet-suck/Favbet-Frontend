import { useMemo } from 'react';
import { FiltersSlider } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { useGetPathParams } from '../../hooks/useGetPathParams';
import { useTournamentsByCategoryId, useTournamentsByIds } from '../../store';

import styles from './index.module.css';

export const TournamentsMenu = ({ serviceId, onSelect, activeTournament }) => {
  const { t } = useI18n();
  const { isDesktop } = useDeviceStore();
  const { category } = useGetPathParams(serviceId);
  const { categoryId } = category || {};
  const tournamentsByCategoryId = useTournamentsByCategoryId(
    categoryId,
    serviceId
  );
  const tournaments = useTournamentsByIds(tournamentsByCategoryId, serviceId);

  const menuItems = useMemo(
    () =>
      tournaments
        ? [
            {
              label: t('sportsBook.tournamentsMenu.all'),
              id: null,
              active: Boolean(activeTournament)
            },
            ...tournaments.map(({ tournamentName, tournamentId }) => ({
              label: tournamentName,
              id: tournamentId,
              active: tournamentId === activeTournament
            }))
          ]
        : [],
    [activeTournament, t, tournaments]
  );

  return (
    <FiltersSlider
      selectedItems={[activeTournament]}
      items={menuItems}
      isButtonsEnabled={true}
      isDesktop={isDesktop}
      onChange={onSelect}
      classNames={{
        containerClassName: styles.wrapper,
        itemClassName: styles.item,
        activeClassName: styles.active,
        activeTextClassName: styles.activeItemText
      }}
    />
  );
};
