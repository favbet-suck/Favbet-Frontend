import { useOtherSettings } from '@namespace/cms';
import { CasinoTypeUnion } from '@namespace/games/src/types';
import { useGetCategoriesList } from '../../../../../../libs/games';

export const useGetCategories = ({
  casinoType
}: {
  casinoType: CasinoTypeUnion;
}) => {
  const { categoriesById } = useGetCategoriesList({
    casinoType,
    showLobbyCategory: false
  });
  const { lobbyCategories = [] } = useOtherSettings();

  return lobbyCategories
    .map((id: string) => {
      if (!categoriesById[id]) {
        return null;
      }

      const { label, logo } = categoriesById[id];

      return {
        label,
        logo,
        id
      };
    })
    .filter(Boolean);
};
