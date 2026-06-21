import type { FC } from 'react';

type TimerProps = {
  timer?: string | null;
};

type TimerCounterProps = {
  timer2?: boolean;
  eventTimerCounter: string | null;
  eventTimerCounter2: string | null;
};

const MainTimer: FC<TimerProps> = ({ timer }) => <>{timer ?? ''}</>;

const AdditionalTimer: FC<TimerProps> = ({ timer }) => (
  <>{timer != null ? ` (+${timer})` : ''}</>
);

export const TimerCounter: FC<TimerCounterProps> = ({
  timer2,
  eventTimerCounter,
  eventTimerCounter2
}) => {
  return (
    <span data-role="event-live-timer">
      {timer2 ? (
        <AdditionalTimer timer={eventTimerCounter2} />
      ) : (
        <MainTimer timer={eventTimerCounter} />
      )}
    </span>
  );
};
