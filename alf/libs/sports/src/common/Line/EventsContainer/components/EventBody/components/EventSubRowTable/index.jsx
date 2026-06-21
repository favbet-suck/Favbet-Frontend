import { LINE_VIEW } from '../../../../../../../constants';
import HeadMarket from '../HeadMarket';

import styles from './index.module.css';

const EventSubRowTable = ({
  headGroups,
  eventId,
  lineKey,
  isDisplayHeadMarkets,
  amplitudeEntryPoint
}) => {
  return (
    isDisplayHeadMarkets &&
    headGroups.map((headGroup) => {
      const { resultTypeId, marketTemplateId } = headGroup;

      return (
        <HeadMarket
          key={`${resultTypeId}-${marketTemplateId}`}
          eventId={eventId}
          lineKey={lineKey}
          resultTypeId={resultTypeId}
          marketTemplateId={marketTemplateId}
          lineView={LINE_VIEW.TABLE}
          data-role="c-eventSubRowTable-headGroup"
          classNames={{
            marketClassName: styles.market
          }}
          amplitudeEntryPoint={amplitudeEntryPoint}
        />
      );
    })
  );
};

export default EventSubRowTable;
