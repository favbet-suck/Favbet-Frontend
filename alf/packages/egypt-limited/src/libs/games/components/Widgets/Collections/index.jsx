import LobbyWidgetCarousel from '../../../common/LobbyWidgetCarousel';
import { useWidgetCategoriesWithLink } from '../../../hooks/useWidgetCategoriesWithLink';

const Collections = ({ config }) => {
  const { casinoType } = config;

  const categories = useWidgetCategoriesWithLink(casinoType);

  if (!categories.length) {
    return null;
  }

  return (
    <LobbyWidgetCarousel
      items={categories}
      title="casinoGames.themesSlider.title"
      isCasinoCollections={true}
    />
  );
};

export default Collections;
