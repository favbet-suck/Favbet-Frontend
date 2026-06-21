import { useMemo } from 'react';
import * as amplitude from '@amplitude/analytics-browser';
import { useAmplitudeSettings } from '@namespace/cms/src/hooks/useAmplitudeSettings';

type UseGetAmplitudeResult = {
  amplitude: typeof amplitude | null;
  isUserPropertiesEnabled: boolean;
};

const useGetAmplitude = (): UseGetAmplitudeResult => {
  const amplitudeSettings = useAmplitudeSettings();

  return useMemo(() => {
    const { web } = amplitudeSettings || {};
    const { enabled = false, enableUserProperties = false } = web || {};
    const isAnalyticAllowed =
      process.env.NODE_ENV !== 'development' ||
      process.env.TURN_ANALYTIC_LIBS_ON === 'true';
    const isAmplitudeEnabled = isAnalyticAllowed && enabled;

    return {
      amplitude: isAmplitudeEnabled ? amplitude : null,
      isUserPropertiesEnabled: isAmplitudeEnabled && enableUserProperties
    };
  }, [amplitudeSettings]);
};

export default useGetAmplitude;
