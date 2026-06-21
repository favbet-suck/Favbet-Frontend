import { useBonusesStore } from '../../store';

export const useConvertationConfig = () => {
  const { convertationConfig } = useBonusesStore(['convertationConfig']);

  return convertationConfig;
};
