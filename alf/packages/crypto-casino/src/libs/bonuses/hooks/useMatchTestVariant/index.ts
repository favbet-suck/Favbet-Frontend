import { useABTest } from '@namespace/ab-test';

export const useMatchTestVariant = (
  testName: string,
  targetVariant: string
) => {
  const test = useABTest(testName);

  // return test?.group === targetVariant;
  return test?.group !== targetVariant;
};
