import { getTopEventPresets } from '../../../api/getTopEventPresets';
import { useSportsbookStore } from '../../store';
import { ServiceId } from '../../types';

const { setState } = useSportsbookStore;

export const fetchTopEventPresetsAction = async ({
  lang,
  serviceId,
  tzDiff
}: {
  lang: string;
  serviceId: ServiceId;
  tzDiff: number;
}) => {
  const topEvents = await getTopEventPresets({
    lang,
    serviceId,
    tzDiff
  });

  setState({
    topEvents: topEvents.presets,
    topEventsDataState: {
      isLoaded: true
    }
  });
};
