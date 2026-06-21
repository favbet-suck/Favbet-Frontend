import { useCallback, useEffect, useState } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { getBetslipKey } from '@namespace/betslip';
import { betslipActions } from '@namespace/betslip/src/store';
import { useComponentConfig } from '@namespace/cms';
import { useOutcomeCalculation } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { POST_MESSAGE_TYPES, usePostMessage } from '@namespace/widget';
import { BetId, betsActions, useBetsStore } from '../../store';
import { Card } from './components/Card';
import { Coefs } from './components/Coefs';
import { EmptyState } from './components/EmptyState';

import styles from './index.module.css';

const { MULTIPLE_OF_THE_DAY_ADD_TO_BETSLIP } = POST_MESSAGE_TYPES;

const { ADD_EXPRESS, FETCH_EXPRESS_DAY } = betsActions;
const { SET_BETSLIP_OPEN } = betslipActions;

type MultipleOfTheDayProps = {
  setActiveTabIndex?: (index: number) => void;
};

export const MultipleOfTheDay = ({
  setActiveTabIndex = () => {}
}: MultipleOfTheDayProps) => {
  const { isShowAddToBetslipButton = true } = useComponentConfig();
  const { isDesktop } = useDeviceStore();
  const [currentId, setCurrentId] = useState<BetId>(0);
  const { t, language } = useI18n();
  const outcomeCalculation = useOutcomeCalculation();
  const { expressDay } = useBetsStore(['expressDay']);
  const { coefs = {}, data = {}, ids = [], id } = expressDay;
  const { events = [] } = data[currentId] || {};
  const bonusEvent = events.at(-1);
  const coef = coefs[currentId];
  const { postMessage } = usePostMessage();

  const addExpress = useCallback(async () => {
    logAction(LOG_ACTIONS.MULTIPLE_OF_THE_DAY_BET, {
      outcome: coef,
      expressId: currentId
    });
    await ADD_EXPRESS({ id: currentId, betslipKey: getBetslipKey() });
    setActiveTabIndex(0); // todo: rewrite this flow
    SET_BETSLIP_OPEN(true);
    postMessage(MULTIPLE_OF_THE_DAY_ADD_TO_BETSLIP, '');
  }, [ADD_EXPRESS, currentId, setActiveTabIndex]);

  useEffect(() => {
    FETCH_EXPRESS_DAY();
  }, [language]);

  useEffect(() => {
    logAction(LOG_ACTIONS.MULTIPLE_OF_THE_DAY_CLICK);
  }, []);

  useEffect(() => {
    if (id) {
      setCurrentId(id);
    }
  }, [id]);

  if (!currentId || !coefs[currentId]) {
    return <EmptyState />;
  }

  return (
    <Box className={styles.container} direction="column">
      <Coefs
        ids={ids}
        coefs={coefs}
        currentId={currentId}
        onClick={setCurrentId}
      />
      {events.slice(0, events.length - 1).map((value, index) => (
        <Box key={value.outcome_id} direction="column">
          <Card data-role="multiple-of-the-day" index={index} {...value} />
        </Box>
      ))}
      {bonusEvent && (
        <Card
          data-role="multiple-of-the-day-bonus"
          {...bonusEvent}
          isBonus={true}
        />
      )}
      <Box
        data-role="expressDay-overall"
        className={styles.overall}
        justify="between"
        top="s"
      >
        <AText color="betslip_txt_color_1" size="m" className={styles.title}>
          {t('expressDay.overall')}
        </AText>
        <Box className={styles.coef} right="s">
          <AText color="betslip_txt_color_1" size="l" breed="B">
            {outcomeCalculation(coef)}
          </AText>
        </Box>
      </Box>
      {isShowAddToBetslipButton && (
        <Button
          data-role="expressDay-addToBetslip"
          className={styles.button}
          intent="primary"
          onClick={addExpress}
          key={coefs[currentId]} // ios rerender value fix
        >
          <Box direction="column" align="center">
            <AText size="m" breed="BU">
              {t('expressDay.addToBetslip')}
            </AText>
            {!isDesktop && (
              <Box
                data-role="expressDay-overall-btn"
                align="center"
                className={styles.buttonOverall}
                justify="center"
              >
                <AText size="s">{t('expressDay.addToBetslip.overall')}</AText>
                <AText size="s" breed="BU">
                  {`: `}
                  {outcomeCalculation(coefs[currentId])}
                </AText>
              </Box>
            )}
          </Box>
        </Button>
      )}
    </Box>
  );
};
