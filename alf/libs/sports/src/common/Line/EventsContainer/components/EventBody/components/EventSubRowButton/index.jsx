import { memo } from 'react';
import { Box } from '@alf/uikit';
import { INCREASED_ODDS, LINE_VIEW } from '../../../../../../../constants';
import EventParticipants from '../../../../../../EventParticipants';
import { IncreasedOddsIcon } from '../../../../../../IncreasedOddsIcon';
import LiveScore from '../../../../../../LiveScore';
import HeadMarket from '../HeadMarket';

import styles from './index.module.css';

export const EventSubRowButton = memo(
  ({
    headGroups,
    isActiveLink,
    isDisplayHeadMarkets,
    eventId,
    lineKey,
    amplitudeEntryPoint,
    increasedOdds
  }) => (
    <Box flex="1 0 100%" justify="between" align="center">
      <EventParticipants
        eventId={eventId}
        isActiveLink={isActiveLink}
        isDisplayAdditionalData={true}
      />
      <LiveScore
        eventId={eventId}
        isShortVersion={true}
        lineView={LINE_VIEW.BUTTON}
      />
      {increasedOdds === INCREASED_ODDS.YES && <IncreasedOddsIcon />}
      <Box>
        {isDisplayHeadMarkets &&
          headGroups.map((headGroup) => {
            const { resultTypeId, marketTemplateId } = headGroup;

            return (
              <HeadMarket
                key={`${resultTypeId}-${marketTemplateId}`}
                eventId={eventId}
                lineKey={lineKey}
                resultTypeId={resultTypeId}
                marketTemplateId={marketTemplateId}
                lineView={LINE_VIEW.BUTTON}
                data-role="c-eventSubRowTable-headGroup"
                classNames={{
                  marketClassName: styles.market,
                  emptyMarketContainerClassName: styles.eventSubRowContainer
                }}
                amplitudeEntryPoint={amplitudeEntryPoint}
              />
            );
          })}
      </Box>
    </Box>
  )
);
