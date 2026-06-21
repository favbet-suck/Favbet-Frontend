import { memo } from 'react';
import { E_CRICKET_SPORTFORM_IDS, SPORT_IDS } from '../../constants';
import { useEventFields } from '../../store';
import {
  Baseball,
  Basketball3x3,
  BeachSoccer,
  Cricket,
  Cybersport,
  ECricket,
  EFighting,
  Handball,
  IceHockey,
  Kabaddi,
  Pickleball,
  ShortFootball,
  Soccer,
  Sport,
  Tennis,
  Volleyball,
  WaterPolo
} from './Sports';

const Score = ({
  eventId,
  isShortVersion = false,
  lineView,
  setEventResultText
}) => {
  const { sportId, eventResultId, sportformId } = useEventFields({
    eventId,
    fields: ['sportId', 'eventResultId', 'sportformId']
  });

  const {
    byResultType = [],
    total = [],
    current = []
  } = useEventFields({
    eventId,
    fieldPath: 'scoreboard',
    fields: ['byResultType', 'total', 'current']
  });

  switch (sportId) {
    case SPORT_IDS.KABADDI:
      return (
        <Kabaddi
          sportId={sportId}
          eventId={eventId}
          eventResultId={eventResultId}
          byResultType={byResultType}
          total={total}
          isShortVersion={isShortVersion}
          lineView={lineView}
        />
      );

    case SPORT_IDS.E_FIGHTING_B2B:
    case SPORT_IDS.E_FIGHTING:
      return (
        <EFighting
          sportId={sportId}
          eventId={eventId}
          eventResultId={eventResultId}
          byResultType={byResultType}
          total={total}
          isShortVersion={isShortVersion}
          lineView={lineView}
          sportformId={sportformId}
          setEventResultText={setEventResultText}
        />
      );

    case SPORT_IDS.BASEBALL:
      return (
        <Baseball
          sportId={sportId}
          eventResultId={eventResultId}
          byResultType={byResultType}
          total={total}
          isShortVersion={isShortVersion}
          lineView={lineView}
        />
      );

    case SPORT_IDS.E_FOOTBALL_B2B:
    case SPORT_IDS.SOCCER:
    case SPORT_IDS.E_FOOTBALL:
      return (
        <Soccer
          sportId={sportId}
          eventResultId={eventResultId}
          byResultType={byResultType}
          total={total}
          isShortVersion={isShortVersion}
          lineView={lineView}
          current={current}
        />
      );

    case SPORT_IDS.PADEL:
    case SPORT_IDS.TENNIS:
      return (
        <Tennis
          sportId={sportId}
          eventResultId={eventResultId}
          byResultType={byResultType}
          total={total}
          isShortVersion={isShortVersion}
          lineView={lineView}
          current={current}
        />
      );

    case SPORT_IDS.CYBERSPORT:
      return (
        <Cybersport
          sportId={sportId}
          eventResultId={eventResultId}
          byResultType={byResultType}
          total={total}
          isShortVersion={isShortVersion}
          lineView={lineView}
          sportformId={sportformId}
        />
      );

    case SPORT_IDS.ICE_HOCKEY:
    case SPORT_IDS.ICE_HOCKEY_STATISTICS:
    case SPORT_IDS.FLOORBALL:
    case SPORT_IDS.BALL_HOCKEY:
      return (
        <IceHockey
          sportId={sportId}
          eventResultId={eventResultId}
          byResultType={byResultType}
          total={total}
          isShortVersion={isShortVersion}
          lineView={lineView}
        />
      );

    case SPORT_IDS.FORMULA_1:
      return null;

    case SPORT_IDS.CRICKET:
      return (
        <Cricket
          eventId={eventId}
          eventResultId={eventResultId}
          byResultType={byResultType}
          total={total}
          isShortVersion={isShortVersion}
          lineView={lineView}
          sportformId={sportformId}
        />
      );

    case SPORT_IDS.E_CRICKET_B2B:
    case SPORT_IDS.E_CRICKET:
      if (
        E_CRICKET_SPORTFORM_IDS.includes(sportformId) &&
        (byResultType.length || total.length)
      ) {
        return (
          <ECricket
            eventId={eventId}
            byResultType={byResultType}
            isShortVersion={isShortVersion}
            lineView={lineView}
          />
        );
      }

      return (
        <Sport
          sportId={sportId}
          eventId={eventId}
          byResultType={byResultType}
          total={total}
          isShortVersion={isShortVersion}
          lineView={lineView}
        />
      );

    case SPORT_IDS.SHORT_FOOTBALL_B2B:
    case SPORT_IDS.SHORT_FOOTBALL:
      return (
        <ShortFootball
          sportId={sportId}
          eventResultId={eventResultId}
          byResultType={byResultType}
          total={total}
          isShortVersion={isShortVersion}
          lineView={lineView}
        />
      );

    case SPORT_IDS.BASKETBALL3X3:
      return (
        <Basketball3x3
          sportId={sportId}
          eventResultId={eventResultId}
          byResultType={byResultType}
          total={total}
          isShortVersion={isShortVersion}
          lineView={lineView}
        />
      );

    case SPORT_IDS.HANDBALL:
      return (
        <Handball
          sportId={sportId}
          eventResultId={eventResultId}
          byResultType={byResultType}
          total={total}
          isShortVersion={isShortVersion}
          lineView={lineView}
        />
      );

    case SPORT_IDS.VOLLEYBALL:
      return (
        <Volleyball
          sportId={sportId}
          eventResultId={eventResultId}
          byResultType={byResultType}
          total={total}
          isShortVersion={isShortVersion}
          lineView={lineView}
        />
      );

    case SPORT_IDS.BEACH_FOOTBALL:
      return (
        <BeachSoccer
          sportId={sportId}
          eventResultId={eventResultId}
          byResultType={byResultType}
          total={total}
          isShortVersion={isShortVersion}
          lineView={lineView}
        />
      );

    case SPORT_IDS.WATER_POLO_GAME:
      return (
        <WaterPolo
          sportId={sportId}
          eventResultId={eventResultId}
          byResultType={byResultType}
          total={total}
          isShortVersion={isShortVersion}
          lineView={lineView}
        />
      );

    case SPORT_IDS.PICKLEBALL:
      return (
        <Pickleball
          sportId={sportId}
          eventResultId={eventResultId}
          byResultType={byResultType}
          total={total}
          isShortVersion={isShortVersion}
          lineView={lineView}
        />
      );

    default:
      return (
        <>
          <Sport
            sportId={sportId}
            eventId={eventId}
            byResultType={byResultType}
            total={total}
            isShortVersion={isShortVersion}
            lineView={lineView}
          />
        </>
      );
  }
};

export default memo(Score);
