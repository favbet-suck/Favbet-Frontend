import { useCallback, useEffect, useMemo, useState } from 'react';
import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { Box, Button, Overlay } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { CommonLoader, NoData } from '@namespace/common';
import { useDeviceStore, useGetPlatform } from '@namespace/device';
import { DATE_FORMATS_TYPES, useI18n } from '@namespace/i18n';
import { useRouteParams } from '@namespace/router';
import { useThemeComponents } from '@namespace/themes';
import { betsActions, CasinoGameRoundsFilter, useBetsStore } from '../../store';
import { CasinoHeader } from '../CasinoHistory/components/GameSectionResult/components/CasinoHeader';
import { CasinoHistoryItem } from '../CasinoHistory/components/GameSectionResult/components/CasinoHistoryItem';
import { CasinoDetailsProps } from './types';

import styles from '../CasinoHistory/components/GameSectionResult/index.module.css';

const { GET_CASINO_GAME_ROUNDS } = betsActions;

const mapper = (data: CasinoGameRoundsFilter) => data;

export const CasinoDetails = ({
  classNames = {},
  iconConfig = {},
  isNeedClock = true,
  isNeedCopy = false,
  noDataImgName,
  normalizeFilterData = mapper
}: CasinoDetailsProps) => {
  const platform = useGetPlatform();

  const { t, f, language: lang } = useI18n();
  const { isDesktop } = useDeviceStore();
  const { casinoDetails } = useGeneralRoutes();
  const { isBetsFetching, gameRounds, gameRoundsName, isShowMoreRounds } =
    useBetsStore([
      'isBetsFetching',
      'gameRounds',
      'gameRoundsName',
      'isShowMoreRounds'
    ]);
  const { date, categoryId, gameId } = useRouteParams(
    `${casinoDetails}/:date/:categoryId/:gameId`
  );
  const { NoBetsFound } = useThemeComponents();

  const dateValue = typeof date === 'string' ? date : '';
  const dateDt = useMemo(() => new Date(dateValue || 0).getTime(), [dateValue]);
  const [page, setPage] = useState(1);
  const pageLimit = 20;
  const filterData = useMemo(() => {
    return {
      startDate: f
        .getDateTime({ date: dateDt, fromUTC: true })
        .startOf('day')
        .toFormat(DATE_FORMATS_TYPES.API_WITH_TIME),
      endDate: f
        .getDateTime({ date: dateDt, fromUTC: true })
        .startOf('day')
        .plus({ days: 1 })
        .toFormat(DATE_FORMATS_TYPES.API_WITH_TIME),
      categoryId
    };
  }, [f, dateDt, categoryId]);

  useEffect(() => {
    if (gameId && dateValue) {
      GET_CASINO_GAME_ROUNDS(
        normalizeFilterData(filterData),
        gameId,
        page,
        pageLimit,
        undefined,
        { platform, lang }
      );
    }
  }, [
    filterData,
    gameId,
    page,
    pageLimit,
    normalizeFilterData,
    dateValue,
    platform,
    lang
  ]);

  const showMore = useCallback(() => {
    setPage(page + 1);
  }, [page, setPage]);

  const {
    titleClass = '',
    iconClass = '',
    labelClass = '',
    headerClass = '',
    customFont = '',
    casinoHistoryHeaderDate = '',
    customContainerItem = '',
    customGameResultWrapper = '',
    dateWidthClassName = '',
    showMoreClass = ''
  } = classNames;

  if (isEmpty(gameRounds)) {
    return (
      <>
        {isBetsFetching && (
          <Overlay>
            <CommonLoader />
          </Overlay>
        )}
        {NoBetsFound ? (
          <NoBetsFound
            withActionUrl={false}
            titleKey="personaloffice.nodata.text"
            hintKey=""
            hintSecondRowKey=""
            buttonHint=""
          />
        ) : (
          <NoData imgNameProps={noDataImgName} />
        )}
      </>
    );
  }

  return (
    <Box direction="column">
      {isBetsFetching && (
        <Overlay>
          <CommonLoader />
        </Overlay>
      )}
      <Box
        direction="column"
        margin={isDesktop ? 'm' : 's 0'}
        className={clsx(
          styles.CasinoGameResultWrapper,
          customGameResultWrapper
        )}
      >
        <CasinoHeader
          titleClass={titleClass}
          iconClass={iconClass}
          headerClass={headerClass}
          casinoHistoryHeaderDate={casinoHistoryHeaderDate}
          gameName={gameRoundsName.gameName}
          providerName={gameRoundsName.providerName}
          date={
            dateValue
              ? f
                  .getDateTime({ date: dateDt })
                  .toFormat(DATE_FORMATS_TYPES.dd_MM_yyyy)
              : ''
          }
          isNeedClock={isNeedClock}
          dateWidthClassName={dateWidthClassName}
        />
        <Box className={styles.CasinoItemsWrapper}>
          {gameRounds?.map((roundItem, index) => (
            <CasinoHistoryItem
              // eslint-disable-next-line react/no-array-index-key
              key={`${roundItem.internalRoundId}-${index}`}
              roundId={roundItem.internalRoundId}
              roundData={roundItem}
              date={f
                .getDateTime({
                  date: String(roundItem.createdAt),
                  fromUTC: false
                })
                .toFormat(DATE_FORMATS_TYPES.CASINO_ROUNDS_DATE_FORMAT)}
              translate={t}
              isShowBonusIcon={roundItem.walletType !== 'real'}
              status={roundItem.status}
              customLabel={labelClass}
              customFont={customFont}
              customContainerItem={customContainerItem}
              iconConfig={iconConfig}
              isNeedCopy={isNeedCopy}
              gameName={gameRoundsName.gameName}
              providerName={gameRoundsName.providerName}
              customLabelWrapper=""
              isNeedIconOpacity={false}
            />
          ))}
        </Box>
      </Box>
      {isShowMoreRounds && (
        <Button
          className={clsx(styles.btn, showMoreClass)}
          size="m"
          actionType="color3"
          intent="quaternary"
          onClick={showMore}
          processing={isBetsFetching}
        >
          {t('bets.betsCasino.table.showMore')}
        </Button>
      )}
    </Box>
  );
};
