import { FETestConfig, FETests } from '../../store/types';
import getRandomIndex from '../getRandomIndex';
import haveOptionInNewFETests from '../haveOptionInNewFETests';

const getFETest = (feTest: FETestConfig, prevFETests: FETests) => {
  const haveOptions = haveOptionInNewFETests(
    prevFETests[feTest.name],
    feTest.options
  );

  if (prevFETests[feTest.name] && haveOptions) {
    return {
      [feTest.name]: prevFETests[feTest.name]
    };
  }

  const optionsPercent = feTest.options.reduce<number[]>(
    (accumulator, option) => [...accumulator, option.percent],
    []
  );

  const optionPercentIndex = getRandomIndex(optionsPercent);

  return { [feTest.name]: feTest.options[optionPercentIndex].name };
};

export default getFETest;
