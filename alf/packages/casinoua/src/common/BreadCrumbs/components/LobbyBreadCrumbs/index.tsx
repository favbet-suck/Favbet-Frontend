import { useLobbyBreadCrumbsItems } from '../../hooks';
import { BreadCrumbsRender } from '../BreadCrumbsRender';

export const LobbyBreadCrumbs = () => {
  const { breadCrumbItems } = useLobbyBreadCrumbsItems();

  if (breadCrumbItems.length <= 1) {
    return null;
  }

  return <BreadCrumbsRender breadCrumbItems={breadCrumbItems} />;
};
