import { useGeneratePromoBreadCrumbsItems } from '../../hooks';
import { BreadCrumbsRender } from '../BreadCrumbsRender';

export const PromoBreadCrumbs = () => {
  const { links } = useGeneratePromoBreadCrumbsItems();

  return <BreadCrumbsRender breadCrumbItems={links} />;
};
