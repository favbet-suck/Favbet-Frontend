import { useMemo } from 'react';

type SectionLike = { type: string; id?: string };

export const useStructuredSections = (
  categories: SectionLike[],
  inHouseJackpot: SectionLike | false
) => {
  const jackpotsFinal = useMemo(() => {
    return [...(inHouseJackpot ? [inHouseJackpot] : []), ...categories];
  }, [inHouseJackpot, categories]);

  return jackpotsFinal;
};
