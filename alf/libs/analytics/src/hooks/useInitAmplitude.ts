import { useEffect, useState } from 'react';
import { sessionReplayPlugin } from '@amplitude/plugin-session-replay-browser';
import { useAmplitudeSettings } from '@namespace/cms/src/hooks/useAmplitudeSettings';
import { COOKIES_KEYS, getCookie } from '@namespace/helpers';
import useGetAmplitude from './useGetAmplitude';

const useInitAmplitude = () => {
  const amplitudeSettings = useAmplitudeSettings();
  const apiKey = amplitudeSettings?.apiKey;
  const web = amplitudeSettings?.web;
  const defaultEvents = web?.defaultEvents || {};
  const isSessionReplayEnabled = web?.enableSessionReplay;
  const { amplitude } = useGetAmplitude();

  const {
    attribution = false,
    pageViews = false,
    sessions = false,
    formInteractions = false,
    fileDownloads = false,
    elementInteractions = false
  } = defaultEvents;

  const isAutomationTestRun = getCookie(COOKIES_KEYS.IS_AUTOMATION_TEST_RUN);

  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    if (!amplitude || !apiKey || isAutomationTestRun || isInitialized) {
      return;
    }

    if (isSessionReplayEnabled) {
      const sessionReplayTracking = sessionReplayPlugin();

      amplitude.add(sessionReplayTracking);
    }

    amplitude
      .init(apiKey, {
        identityStorage: 'localStorage',
        autocapture: {
          attribution,
          pageViews,
          sessions,
          formInteractions,
          fileDownloads,
          elementInteractions
        }
      })
      .promise.then(() => {
        console.log('Amplitude initialized successfully');
        setIsInitialized(true);
      });
  }, [
    amplitude,
    apiKey,
    isAutomationTestRun,
    isInitialized,
    attribution,
    pageViews,
    sessions,
    formInteractions,
    fileDownloads,
    elementInteractions,
    isSessionReplayEnabled
  ]);

  return null;
};

export default useInitAmplitude;
