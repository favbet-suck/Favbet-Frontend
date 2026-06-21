import { Box } from '@alf/uikit';
import { useEventFields, useEventMarketId } from '../../../../../../../store';
import EventMarket from '../../../../../../EventMarket';
import { EmptyMarket } from '../../../../../../EventMarketContainer/EmptyMarket';

const HeadMarket = ({
  eventId,
  lineKey,
  resultTypeId,
  marketTemplateId,
  lineView,
  'data-role': dataRole,
  amplitudeEntryPoint,
  classNames = {}
}) => {
  const { emptyMarketContainerClassName = '', marketClassName = '' } =
    classNames;
  const { canceled, finished, inprogress } = useEventFields({
    eventId,
    fields: ['canceled', 'finished', 'inprogress']
  });

  const marketId = useEventMarketId({
    resultTypeId,
    marketTemplateId,
    eventId,
    lineKey
  });
  const isEmptyState = canceled || finished || inprogress;

  return (
    <Box data-role={dataRole} className={marketClassName}>
      {!isEmptyState && marketId ? (
        <EventMarket
          marketId={marketId}
          marketTemplateId={marketTemplateId}
          resultTypeId={resultTypeId}
          lineView={lineView}
          eventId={eventId}
          amplitudeEntryPoint={amplitudeEntryPoint}
        />
      ) : (
        <Box flex="1 1 100%" gap="xs">
          <EmptyMarket
            marketTemplateId={marketTemplateId}
            lineView={lineView}
            className={emptyMarketContainerClassName}
          />
        </Box>
      )}
    </Box>
  );
};

export default HeadMarket;
