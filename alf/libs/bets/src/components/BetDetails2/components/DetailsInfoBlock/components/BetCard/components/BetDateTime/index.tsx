import React from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { convertOutcomeDate } from '../../../../../../utils/convertOutcomeDate';

import styles from '../../../../index.module.css';

const EventInfo: React.FC<{
  condition: boolean;
  className: string;
  children: React.ReactNode;
}> = ({ condition, className, children }) => {
  if (!condition) {
    return null;
  }

  return (
    <Box className={className} padding="xs s">
      {children}
    </Box>
  );
};

type BetDateTimeProps = {
  serviceId?: string | number;
  eventDt?: number;
  liveTitleClass?: string;
};

export const BetDateTime: React.FC<BetDateTimeProps> = ({
  serviceId,
  eventDt,
  liveTitleClass = ''
}) => {
  const { t, f } = useI18n();
  const date = convertOutcomeDate(eventDt, f, 'date');
  const time = convertOutcomeDate(eventDt, f);

  const hasServiceId = Boolean(serviceId);
  const hasDate = Boolean(date);
  const hasTime = Boolean(time);
  const showDateSection = hasServiceId || hasDate;

  return (
    <>
      <EventInfo condition={showDateSection} className={styles.eventDate}>
        {hasServiceId && (
          <AText
            breed="BU"
            size="xs"
            color="betslip_accent_color_1"
            className={clsx(styles.liveText, liveTitleClass)}
            data-role="outcome-live-status"
          >
            {t('bets.details.live')}
          </AText>
        )}
        {hasDate && (
          <AText
            breed="R"
            size="xs"
            color="line_txt_3"
            data-role="outcome-event-date"
          >
            {date}
          </AText>
        )}
      </EventInfo>
      <EventInfo condition={hasTime} className={styles.eventTime}>
        <AText
          data-role="outcome-event-time"
          breed="R"
          size="xs"
          color="line_txt_3"
        >
          {time}
        </AText>
      </EventInfo>
    </>
  );
};
