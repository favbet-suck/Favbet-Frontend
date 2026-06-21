import { useEffect } from 'react';
import { isEmpty } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms/src/storeSettings';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { abTestActions, useABTestStore } from '../../store';

const { FETCH_AB_SEGMENTS } = abTestActions;

const useInitABSegments = () => {
  const { abSegments, isSegmentsLoaded } = useABTestStore([
    'abSegments',
    'isSegmentsLoaded'
  ]);
  const isLoggedIn = useIsLoggedIn();
  const { isABSegmentsEnabled } = useOtherSettings();

  useEffect(() => {
    if (
      !isSegmentsLoaded &&
      isEmpty(abSegments) &&
      isABSegmentsEnabled &&
      isLoggedIn
    ) {
      FETCH_AB_SEGMENTS();
    }
  }, [abSegments, isABSegmentsEnabled, isLoggedIn, isSegmentsLoaded]);
};

export default useInitABSegments;
