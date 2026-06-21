import { forwardRef } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { useCyberSportTournamentsIdsByCategoryId } from '../../store';
import { Category } from './Category';

import styles from './index.module.css';

// it's actual tournaments displayed as categories
export const CyberSportCategories = forwardRef((props, ref) => {
  const {
    categoryRoute,
    categoryId,
    activeTournamentId,
    withIcon,
    classNames: { containerClassName = '', itemClassName = '' } = {}
  } = props;
  const ids = useCyberSportTournamentsIdsByCategoryId(categoryId);

  if (ids.length === 0) {
    return null;
  }

  return (
    <Box
      ref={ref}
      direction="column"
      className={clsx(styles.container, containerClassName)}
    >
      {ids.map((tournamentId) => (
        <Category
          className={itemClassName}
          key={`cyberSportMenuTournament-${tournamentId}`}
          categoryId={tournamentId}
          basePath={`${categoryRoute}/${categoryId}`}
          isActive={tournamentId === activeTournamentId}
          withIcon={withIcon}
        />
      ))}
    </Box>
  );
});

CyberSportCategories.displayName = 'CyberSportCategories';
