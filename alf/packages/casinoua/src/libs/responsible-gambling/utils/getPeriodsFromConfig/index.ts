type ConfigType = {
  includedPeriods?: string[];
  excludedPeriods?: string[];
};

const getPeriodsFromConfig = (
  defaultPeriods: string[],
  config: ConfigType = {},
  allPeriodsList: string[]
) => {
  const { excludedPeriods = [], includedPeriods = defaultPeriods } = config;

  if (excludedPeriods.length) {
    return allPeriodsList.filter((period) => !excludedPeriods.includes(period));
  }

  return allPeriodsList.filter((period) => includedPeriods.includes(period));
};

export default getPeriodsFromConfig;
