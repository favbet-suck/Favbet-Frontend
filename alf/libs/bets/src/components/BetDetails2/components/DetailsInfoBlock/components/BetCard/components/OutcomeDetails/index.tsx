import React from 'react';
import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { useEventLink } from '@namespace/sports';
import { DeadHeatDisplay } from '../../../../../../../../common/DeadHeatDisplay';
import { BetElement } from '../../../../../../../../store';
import { Score } from '../../../Score';

import styles from '../../../../index.module.css';

type OutcomeDetails = {
  calculatedOutcome: number | string;
  event: BetElement;
  isDeadHeat: boolean;
  isShowGoToEventButton: boolean;
};

const OutcomeDetails = ({
  calculatedOutcome,
  event,
  isDeadHeat,
  isShowGoToEventButton
}: OutcomeDetails) => {
  const { push } = useHistory();
  const {
    eventId,
    carditemResult,
    effectiveCoef,
    marketName,
    eventName,
    resultTypeName,
    outcomeName,
    fixed,
    resultTotal
  } = event;
  const eventLink = useEventLink({
    eventId: Number(eventId ?? 0),
    event: {
      eventId: Number(eventId ?? 0),
      inprogress: Boolean(event.serviceId),
      serviceId: Number(event.serviceId ?? 0),
      sportId: Number(event.sportId ?? 0)
    }
  });
  const isActiveEvent = carditemResult === 'undefined';
  const { t } = useI18n();
  const eventNameText = eventName ?? '';
  const [homeName = '', awayName = ''] = eventNameText.split(' - ');
  const effectiveCoefValue =
    typeof effectiveCoef === 'number'
      ? effectiveCoef
      : Number(effectiveCoef ?? 0);

  const handleClick = () => {
    if (eventLink && isActiveEvent) {
      push(eventLink);
    }
  };

  return (
    <>
      <Box className={styles.resultBlock} direction="column" margin="s m 0 s">
        <Box align="center" justify="between">
          <AText
            data-role="outcome-market-name"
            breed="R"
            size="m"
            color="po_txt_color_3"
          >
            {`${marketName} / ${resultTypeName}`}
          </AText>
          <Box gap="xs">
            <DeadHeatDisplay effectiveCoef={effectiveCoefValue} size="l" />
            <AText
              breed="B"
              size="l"
              color="po_txt_color_1"
              data-role="outcome-coef"
            >
              {calculatedOutcome}
            </AText>
          </Box>
        </Box>
        <Box align="center">
          <AText
            data-role="outcome-name"
            breed="B"
            size="m"
            color="po_txt_color_1"
          >
            {outcomeName}
          </AText>
          {fixed && (
            <Box className={styles.fixBlock}>
              <AText breed="BU" size="xs" color="betslip_txt_color_3">
                {t('bets.details.fix')}
              </AText>
            </Box>
          )}
        </Box>
      </Box>
      <Box
        className={clsx({
          [styles.activeEvent]: isActiveEvent
        })}
        onClick={isShowGoToEventButton ? handleClick : () => {}}
        direction="column"
      >
        <Box margin="s">
          <Box direction="column" data-role="outcome-event-participants">
            {isDeadHeat ? (
              <AText breed="R" size="xs" color="po_txt_color_3">
                {t('web.bets.deadheat')}
              </AText>
            ) : (
              <>
                <AText breed="R" size="m" color="po_txt_color_1">
                  {homeName}
                </AText>
                <AText breed="R" size="m" color="po_txt_color_1">
                  {awayName}
                </AText>
              </>
            )}
          </Box>
          <Score result={resultTotal} />
        </Box>
        {isActiveEvent && isShowGoToEventButton && (
          <Box justify="center">
            <Button intent="quaternary" actionType="color1" size="s">
              {t('bets.details.button')}
            </Button>
          </Box>
        )}
      </Box>
    </>
  );
};

export { OutcomeDetails };
