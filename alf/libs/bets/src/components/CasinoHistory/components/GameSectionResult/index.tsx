import { useCallback } from 'react';
import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { Box, Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { NoData } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { stringifySearchParams } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useHistory } from '@namespace/router';
import { useThemeComponents } from '@namespace/themes';
import { betsActions } from '../../../../store';
import { GameSectionResultProps } from '../../types';
import { CasinoHeader } from './components/CasinoHeader';
import { CasinoHistoryItem } from './components/CasinoHistoryItem';

import styles from './index.module.css';

const { RESET_CASINO_GAME_ROUNDS } = betsActions;

export const GameSectionResult = ({
  bets,
  currentPage,
  setPage,
  isLoading,
  isEmptyBets,
  format,
  formatDate,
  categoryId,
  'data-role': dataRole,
  isNeedCopy,
  buttonPosition,
  iconConfig = {},
  classNames = {},
  isNeedClock,
  imgName,
  isNeedIconOpacity,
  moreBetsButtonSize = 'm',
  filterConfig
}: GameSectionResultProps) => {
  const { t } = useI18n();
  const { isDesktop } = useDeviceStore();
  const { casinoDetails } = useGeneralRoutes();
  const { push } = useHistory();
  const { NoBetsCasinoFound } = useThemeComponents();

  const {
    titleClass = '',
    iconClass = '',
    labelClass = '',
    headerClass = '',
    dateWidthClassName = '',
    moreBetsClass = '',
    customFont = '',
    casinoHistoryClass = '',
    casinoHistoryHeaderDate = '',
    customContainerItem = '',
    customGameResultWrapper = '',
    noDataWrapperClass = ''
  } = classNames;

  const showDetailRounds = useCallback(
    (
      date: string | number | undefined,
      gameId: string | number | undefined
    ) => {
      const searchParams = stringifySearchParams(filterConfig ?? {});
      RESET_CASINO_GAME_ROUNDS();
      push(
        `${casinoDetails}/${date}/${categoryId}/${gameId}${
          searchParams ? `?${searchParams}` : ''
        }`
      );
    },
    [casinoDetails, categoryId, push, filterConfig]
  );

  const showMore = useCallback(() => {
    setPage((prev) => prev + 1);
  }, [setPage]);

  if (isEmpty(bets) && currentPage === 1) {
    return NoBetsCasinoFound ? (
      <NoBetsCasinoFound />
    ) : (
      <NoData imgNameProps={imgName} className={noDataWrapperClass} />
    );
  }

  return (
    <Box
      direction="column"
      margin={isDesktop ? 'l 0 0' : '0'}
      className={casinoHistoryClass}
    >
      {bets.map((item, index) => {
        const roundDate =
          typeof item.roundDt === 'number' ? item.roundDt : undefined;
        const dateValue = item.date;
        const gameIdValue = item.gameId;
        const safeDate =
          typeof dateValue === 'string' || typeof dateValue === 'number'
            ? dateValue
            : undefined;
        const safeGameId =
          typeof gameIdValue === 'string' || typeof gameIdValue === 'number'
            ? gameIdValue
            : undefined;

        return (
          <Box
            data-role={dataRole && `${dataRole}-bet`}
            direction="column"
            // eslint-disable-next-line react/no-array-index-key
            key={`${item.id}-${index}`}
            className={clsx(
              styles.CasinoGameResultWrapper,
              customGameResultWrapper
            )}
          >
            <CasinoHeader
              isNeedClock={isNeedClock}
              gameName={item?.gameName || ''}
              providerName={item?.providerName || ''}
              date={formatDate(roundDate, format[0])}
              titleClass={titleClass}
              iconClass={iconClass}
              headerClass={headerClass}
              dateWidthClassName={dateWidthClassName}
              casinoHistoryHeaderDate={casinoHistoryHeaderDate}
            />
            <Box className={styles.CasinoItemsWrapper}>
              {item.bets.map((roundItem) => {
                const createdAt =
                  typeof roundItem.createdAt === 'number'
                    ? roundItem.createdAt
                    : undefined;

                return (
                  <CasinoHistoryItem
                    key={roundItem.internalRoundId}
                    roundData={roundItem}
                    roundId={roundItem.internalRoundId}
                    date={formatDate(createdAt, format[1])}
                    translate={t}
                    status={roundItem.status}
                    isShowBonusIcon={roundItem.walletType !== 'real'}
                    gameName={item.gameName}
                    providerName={item.providerName}
                    isNeedCopy={isNeedCopy}
                    customLabel={labelClass}
                    customFont={customFont}
                    customContainerItem={customContainerItem}
                    iconConfig={iconConfig}
                    isNeedIconOpacity={isNeedIconOpacity}
                  />
                );
              })}
            </Box>
            {item.hasMore && Boolean(item.gameId) && (
              <Button
                className={clsx(
                  buttonPosition ? styles[buttonPosition] : '',
                  styles.moreBetsBtn,
                  moreBetsClass
                )}
                size={moreBetsButtonSize}
                actionType="color3"
                intent="quaternary"
                iconRight={<Icon name="icons/general/nav/go-to" size="s" />}
                onClick={() => showDetailRounds(safeDate, safeGameId)}
                processing={isLoading}
              >
                {t('bets.betsCasino.table.moreBets')}
              </Button>
            )}
          </Box>
        );
      })}
      {!isEmptyBets && (
        <Button
          className={styles.btn}
          size={moreBetsButtonSize}
          actionType="color3"
          intent="quaternary"
          onClick={showMore}
          processing={isLoading}
        >
          {t('bets.betsCasino.table.showMore')}
        </Button>
      )}
    </Box>
  );
};
