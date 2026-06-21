import { useMemo } from 'react';
import { useABTestStore } from '../../store';

const useABTest = (testName: string) => {
  const { abTests } = useABTestStore(['abTests']);

  return useMemo(
    () => abTests?.find((test) => test?.name === testName),
    [abTests, testName]
  );
};

export default useABTest;
