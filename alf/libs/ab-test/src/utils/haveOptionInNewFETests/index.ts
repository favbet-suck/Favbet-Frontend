import { VariantList } from '../../store/types';

const haveOptionInNewFETests = (optionName: string, options: VariantList) =>
  options?.some(({ name }) => name === optionName);

export default haveOptionInNewFETests;
