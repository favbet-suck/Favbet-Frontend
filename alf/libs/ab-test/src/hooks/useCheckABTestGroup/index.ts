import { useMemo } from 'react';
import { useABTest } from '../..';

export const useCheckABTestGroup = (abTestName: string, group: string) => {
  const abTest = useABTest(abTestName);

  return useMemo(() => abTest?.group === group, [abTest, group]);
};
