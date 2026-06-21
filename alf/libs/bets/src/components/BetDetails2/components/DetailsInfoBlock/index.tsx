import { Box } from '@alf/uikit';
import type { BetElement } from '../../../../store/types';
import { BetCard } from './components/BetCard';

type BetDetailsInfoBlockClassNames = {
  titleClass?: string;
  wrapperClass?: string;
  liveTitleClass?: string;
};

type BetDetailsInfoBlockProps = {
  elements?: BetElement[];
  cardResult?: string;
  classNames?: BetDetailsInfoBlockClassNames;
  isShowGoToEventButton?: boolean;
};

export const BetDetailsInfoBlock = ({
  elements = [],
  cardResult,
  classNames = {},
  isShowGoToEventButton = true
}: BetDetailsInfoBlockProps) => (
  <Box wrap={true}>
    {elements.map((event, index) => (
      <BetCard
        key={event.eventId ?? index}
        event={event}
        classNames={classNames}
        cardResult={cardResult}
        isShowGoToEventButton={isShowGoToEventButton}
      />
    ))}
  </Box>
);
