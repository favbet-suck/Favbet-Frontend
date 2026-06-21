import { useCallback, useEffect, useMemo, useState } from 'react';
import { Accordion, AText, Box, Button, ICONS_LOCATIONS } from '@alf/uikit';
import { LOG_ACTIONS, logAction, useLogAmplitude } from '@namespace/analytics';
import { betslipActions } from '@namespace/betslip/src/store';
import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { GetBetsHistoryParams } from '../../api/getBetsHistory/types';
import { BET_RESULT_STATUS } from '../../constants';
import { betsActions, useBets, useBetsStore } from '../../store';
import { BetItem as BetItemType } from '../../store/types';
import { AccordionTitle } from './components/AccordionTitle';
import { Bet } from './components/Bet';

import styles from './index.module.css';

const { FETCH_BETS } = betsActions;

type ParsedBetsHistory = {
  settled: BetItemType[];
  unsettled: BetItemType[];
};

const parseBetsHistory = (elements: BetItemType[]): ParsedBetsHistory => {
  const initial: ParsedBetsHistory = {
    settled: [],
    unsettled: []
  };

  return elements.reduce((memo, item) => {
    if (item.cardResult === BET_RESULT_STATUS.UNDEFINED) {
      return {
        ...memo,
        unsettled: [...memo.unsettled, item]
      };
    }

    return {
      ...memo,
      settled: [...memo.settled, item]
    };
  }, initial);
};

type MyBetsConfig = {
  isShowCategoryName?: boolean;
  isShowTournamentName?: boolean;
  isShowOddsType?: boolean;
  isConvertOutcomeName?: boolean;
  resultViewType?: string;
  enableCashout?: boolean;
  isShowGoToAllBetsButton?: boolean;
};

type MyBetsProps = {
  config?: MyBetsConfig;
};

const { SET_BETSLIP_OPEN } = betslipActions;

export const MyBets = ({ config = {} }: MyBetsProps) => {
  const logAmplitude = useLogAmplitude();
  const { t } = useI18n();
  const [isOpenUnsettled, setIsOpenUnsettled] = useState(false);
  const [isOpenSettled, setIsOpenSettled] = useState(false);
  const {
    isShowOddsType = true,
    isConvertOutcomeName = true,
    enableCashout = false,
    isShowGoToAllBetsButton = true
  } = config;
  const [filters, setFilters] = useState<GetBetsHistoryParams>({
    page: 1,
    dateOptionId: '2'
  });
  const { sportBetsHistory, cyberSport } = useGeneralRoutes();
  const { betsCount } = useBetsStore(['betsCount']);
  const bets = useBets();

  const isShowMore = bets.length !== betsCount && betsCount > 10;
  const parsedBets = useMemo(() => {
    const parsed = parseBetsHistory(bets);
    return {
      settled: parsed.settled.slice(0, 10),
      unsettled: parsed.unsettled.slice(0, 20)
    };
  }, [bets]);

  useEffect(() => {
    logAmplitude({
      actionName: LOG_ACTIONS.SPORTS_BOOK_MY_BETS_OPEN,
      isMatchPath: true,
      additionalRoutes: { cybersport: cyberSport }
    });
    logAction(LOG_ACTIONS.MY_BETS_CLICK);
  }, []);

  useEffect(() => {
    FETCH_BETS(filters);
  }, [filters]);

  useEffect(() => {
    if (isOpenUnsettled) {
      setFilters((currentFilter) => ({
        ...currentFilter,
        page: 1
      }));
    }
  }, [isOpenUnsettled]);

  useEffect(() => {
    const currentPage = filters.page ?? 1;

    if (bets.length && isShowMore && currentPage < 2) {
      setFilters((currentFilter) => ({
        ...currentFilter,
        page: (currentFilter.page ?? 1) + 1
      }));
    }
  }, [bets, filters, isShowMore]);

  const onGoToAllBets = useCallback(() => {
    logAction(LOG_ACTIONS.MY_BETS_ALL_BETS);
    SET_BETSLIP_OPEN(false);
  }, []);

  return (
    <>
      <Box direction="column" padding="0 xs" className={styles.container}>
        <Accordion
          data-role="mybets-unsettled"
          title={
            <AccordionTitle
              title={t('mybets.unsettled.title')}
              subTitle={t('mybets.unsettled.title.lastBets')}
            />
          }
          arrowsLocation={ICONS_LOCATIONS.START}
          withArrows={true}
          arrowsSize="s"
          arrowsColor="betslip_txt_color_5"
          classNames={{
            headerClassName: `${styles.accordion} ${
              isOpenUnsettled ? '' : styles.line
            }`,
            openBodyClassName: styles.openBody
          }}
          onToggle={setIsOpenUnsettled}
        >
          {parsedBets.unsettled.length > 0 ? (
            parsedBets.unsettled.map((bet, index) => {
              const key = `unsettled-${bet.cardId}-${index}`;
              return (
                <Bet
                  betData={bet}
                  key={key}
                  isBetSlip={true}
                  settled={false}
                  isShowOddsType={isShowOddsType}
                  isConvertOutcomeName={isConvertOutcomeName}
                  enableCashout={enableCashout}
                />
              );
            })
          ) : (
            <Box justify="center" padding="s">
              <AText size="m" color="betslip_txt_color_4">
                {t('mybets.unsettled.message.empty')}
              </AText>
            </Box>
          )}
        </Accordion>
        <Accordion
          data-role="mybets-settled"
          title={
            <AccordionTitle
              title={t('mybets.settled.title')}
              subTitle={t('mybets.settled.title.today')}
            />
          }
          arrowsLocation={ICONS_LOCATIONS.START}
          withArrows={true}
          arrowsSize="s"
          arrowsColor="betslip_txt_color_5"
          classNames={{
            headerClassName: `${styles.accordion} ${
              isOpenSettled ? '' : styles.line
            }`,
            openBodyClassName: styles.openBody
          }}
          onToggle={setIsOpenSettled}
        >
          {parsedBets.settled.length > 0 ? (
            parsedBets.settled.map((bet, index) => {
              const key = `settled-${bet.cardId}-${index}`;
              return (
                <Bet
                  betData={bet}
                  key={key}
                  settled={true}
                  isShowOddsType={isShowOddsType}
                  isConvertOutcomeName={isConvertOutcomeName}
                />
              );
            })
          ) : (
            <Box justify="center" padding="s">
              <AText size="m" color="betslip_txt_color_4">
                {t('mybets.settled.message.empty')}
              </AText>
            </Box>
          )}
        </Accordion>
      </Box>
      {isShowGoToAllBetsButton && (
        <Box top="m" padding="0 xs">
          <Button
            component={LocalizedLink}
            to={sportBetsHistory}
            intent="quaternary"
            actionType="color3"
            size="l"
            fullWidth={true}
            onClick={onGoToAllBets}
            className={styles.link}
          >
            {t('mybets.allBets')}
          </Button>
        </Box>
      )}
    </>
  );
};
