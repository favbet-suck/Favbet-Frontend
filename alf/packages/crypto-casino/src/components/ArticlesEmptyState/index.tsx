import { useGeneralRoutes } from '@namespace/cms';
import { NoData } from '../common/NoData';

export const ArticlesEmptyState = () => {
  const { lobby } = useGeneralRoutes();

  return (
    <NoData
      image="general/empty-list"
      titleKey="blog.lobby.nodata.title"
      hintKey="blog.lobby.nodata.hint"
      buttonHint="blog.lobby.nodata.button"
      compensateHeight="b-spacing-xl"
      actionUrl={lobby}
    />
  );
};
