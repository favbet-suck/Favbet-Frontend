import { useHead } from '../../../hooks/useHead';
import { BreadCrumbsItemType, constructMicrodata } from './utils';

export const BreadCrumbsMicrodata = ({
  items = []
}: {
  items: BreadCrumbsItemType[];
}) => {
  const breadCrumbs = constructMicrodata(items);

  useHead({
    script: [
      {
        key: 'breadcrumbs-microdata',
        type: 'application/ld+json',
        innerHTML: JSON.stringify(breadCrumbs)
      }
    ]
  });

  return null;
};
