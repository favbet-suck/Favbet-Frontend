import { getCmsPresets } from '../../../api/getCmsPresets';
import { normalizePresets } from '../../normalizers';
import { useSportsbookStore } from '../../store';

const { setState } = useSportsbookStore;

export const fetchCmsPresetsAction = async (data: Record<string, unknown>) => {
  const presets = await getCmsPresets(data);

  setState({
    topEvents: normalizePresets(presets),
    topEventsDataState: {
      isLoaded: true,
      dataCachingTime: Date.now()
    }
  });
};
