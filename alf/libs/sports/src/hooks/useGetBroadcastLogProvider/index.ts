import { useSportsSettings } from '@namespace/cms';
import { useEventFields } from '../../store';
import { useIsBroadcastEnabledForSport } from '../useIsBroadcastEnabledForSport';
import { getBroadcastProvider } from './utils/getBroadcastProvider';
import type { UseGetBroadcastLogProvider } from './types';

export const useGetBroadcastLogProvider: UseGetBroadcastLogProvider = ({
  eventId
}) => {
  const { broadcastProviderPatterns } = useSportsSettings();
  const { broadcast, eventBroadcastUrl, sportId, eventTv } = useEventFields({
    eventId,
    fields: ['broadcast', 'eventBroadcastUrl', 'sportId', 'eventTv']
  });
  const isSportBroadcastEnabled = useIsBroadcastEnabledForSport(sportId);

  if (
    !broadcastProviderPatterns ||
    (!broadcast && !(isSportBroadcastEnabled && eventBroadcastUrl) && !eventTv)
  ) {
    return null;
  }

  return getBroadcastProvider(broadcastProviderPatterns, {
    broadcast,
    eventBroadcastUrl: isSportBroadcastEnabled ? eventBroadcastUrl : null,
    eventTv
  });
};
