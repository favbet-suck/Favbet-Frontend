import { useGenerateHallOfFameBreadCrumbsItems } from '../../hooks';
import { BreadCrumbsRender } from '../BreadCrumbsRender';

export const HallOfFameBreadCrumbs = () => {
  const { links } = useGenerateHallOfFameBreadCrumbsItems();

  return <BreadCrumbsRender breadCrumbItems={links} />;
};
