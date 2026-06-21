import { useABTestStore } from '../../store';

const useFETest = (testName: string) => {
  const { feTests } = useABTestStore(['feTests']);

  return feTests[testName];
};

export default useFETest;
