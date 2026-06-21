import { FETests, FETestsInitConfig } from '../../store/types';
import getRandomIndex from '../getRandomIndex';
import haveOptionInNewFETests from '../haveOptionInNewFETests';

const getFETests = (feTestsData: FETestsInitConfig, prevABTests: FETests) => {
  const newTests: Record<string, string> = {};
  const feTests = feTestsData.reduce((acc, testVariant) => {
    const haveOptions = haveOptionInNewFETests(
      prevABTests[testVariant.name],
      testVariant.options
    );

    if (prevABTests[testVariant.name] && haveOptions) {
      return {
        ...acc,
        [testVariant.name]: prevABTests[testVariant.name]
      };
    }

    if (testVariant.isAddOnPageInit) {
      const optionsPercent = testVariant.options.reduce<number[]>(
        (accumulator, option) => [...accumulator, option.percent],
        []
      );

      const optionPercentIndex = getRandomIndex(optionsPercent);

      newTests[testVariant.name] = testVariant.options[optionPercentIndex].name;

      return {
        ...acc,
        [testVariant.name]: testVariant.options[optionPercentIndex].name
      };
    }

    return acc;
  }, {});

  return { newTests, feTests };
};

export default getFETests;
