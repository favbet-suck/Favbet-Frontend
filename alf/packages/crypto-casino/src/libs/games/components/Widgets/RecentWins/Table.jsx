import { useState } from 'react';
import { isEmpty } from 'lodash-es';
import { AText, Box, DataTable } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { useGamesData } from '@namespace/games';
import { useI18n } from '@namespace/i18n';
import { GamesHeader } from '../../GamesSection/GamesHeader';
import { RecentWinsSkeleton } from './components/RecentWinsSkeleton';
import { useRecentWinsTable } from './hooks/useRecentWinsTable';
import {
  CASINO_GAME_LIST,
  DEFAULT_FAKE_CONFIG,
  DEFAULT_MIN_AMOUNT_FILTER_CONFIG,
  ITEMS_LIMIT,
  LIMIT_TO_SHOW,
  UPDATE_SPEED_MS
} from './constants';

import styles from './index.module.css';

const RecentWinsTableWrapper = () => {
  const { t } = useI18n();
  const { recentWinsTable = {} } = useOtherSettings();
  const {
    isEnabled = false,
    limitToShow = LIMIT_TO_SHOW,
    itemsLimit = ITEMS_LIMIT,
    updateSpeedMs = UPDATE_SPEED_MS,
    recentWinsMin = {},
    fakeRecentWins = {}
  } = recentWinsTable;

  const {
    isEnabled: isFakeWinsEnabled,
    config: fakeWinsConfig = DEFAULT_FAKE_CONFIG
  } = fakeRecentWins;

  const {
    isEnabled: isMinAmountFilterEnabled,
    config: minAmountFilterConfig = DEFAULT_MIN_AMOUNT_FILTER_CONFIG
  } = recentWinsMin;

  const gamesList = useGamesData();

  const [isError, setIsError] = useState(false);

  const { data, isLoading } = useRecentWinsTable({
    limit: itemsLimit,
    gameList: CASINO_GAME_LIST,
    minAmountFilterConfig: isMinAmountFilterEnabled
      ? minAmountFilterConfig
      : {},
    fakeWinsConfig: isFakeWinsEnabled ? fakeWinsConfig : {},
    limitToShow,
    updateSpeedMs,
    setIsError
  });

  if (isEmpty(gamesList) || !isEnabled || (isError && !isFakeWinsEnabled)) {
    return null;
  }

  return (
    <Box
      align="center"
      direction="column"
      data-role="real-time-wins"
      className={styles.wrapper}
    >
      <GamesHeader
        title={t('web.games.widget.recentwins.table')}
        classNames={{
          headerTitleWrapperClassName: styles.recentWinsHeaderTitleWrapper
        }}
      />
      <div className={styles.tableWrapper}>
        {isLoading ? (
          <RecentWinsSkeleton rowsAmount={limitToShow} />
        ) : (
          <DataTable
            data={data}
            columns={[
              {
                Header: t('web.games.widget.recentwins.game'),
                accessor: 'game'
              },
              {
                Header: t('web.games.widget.recentwins.player'),
                accessor: 'player'
              },
              { Header: t('web.games.widget.recentwins.bet'), accessor: 'bet' },
              {
                Header: t('web.games.widget.recentwins.multiplier'),
                accessor: 'multiplier'
              },
              {
                Header: t('web.games.widget.recentwins.win'),
                accessor: 'win',
                DataComponent: ({ row }) => (
                  <AText className={styles.winAmount}>{row.win}</AText>
                )
              }
            ]}
            classNames={{
              tHeadRow: styles.tHeadRow,
              customRow: styles.customRow,
              tHeadCell: styles.tHeadCell,
              table: styles.table,
              primaryRow: styles.primaryRow,
              secondaryRow: styles.secondaryRow,
              customCell: styles.customCell
            }}
          />
        )}
      </div>
    </Box>
  );
};

export default RecentWinsTableWrapper;
