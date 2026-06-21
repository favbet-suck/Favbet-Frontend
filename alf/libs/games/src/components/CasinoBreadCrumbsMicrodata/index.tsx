import { useMemo } from 'react';
import { isString } from 'lodash-es';
import { useConfig, useGeneralRoutes } from '@namespace/cms';
import { BreadCrumbsMicrodata } from '@namespace/common';
import { IS_PRERENDER } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { CASINO_TYPE } from '../../constants';
import {
  useBreadCrumbsItems,
  useGetFeedName,
  useGetURLFilters
} from '../../hooks';
import { useCategory, useProvider } from '../../store/selectors';

type Props = {
  id: string;
};

const CasinoBreadCrumbsMicrodata = ({ id }: Props) => {
  const { config }: { config?: { isPrerenderOnly?: boolean } } = useConfig(id);
  const generateBreadCrumbsItems = useBreadCrumbsItems();
  const feedName = useGetFeedName(CASINO_TYPE.CASINO);
  const { isPrerenderOnly = true } = config || {};
  const { t } = useI18n();
  const { games: casinoRoute } = useGeneralRoutes();
  const [selectedProviders, selectedCategory] = useGetURLFilters(
    CASINO_TYPE.CASINO
  );

  const currentProvider = isString(selectedProviders)
    ? selectedProviders
    : selectedProviders[0];
  const category = useCategory(selectedCategory, feedName);
  const provider = useProvider(currentProvider || '');
  const isRender = !isPrerenderOnly || (isPrerenderOnly && IS_PRERENDER);

  const items = useMemo(() => {
    return generateBreadCrumbsItems(
      category || {},
      provider || {},
      casinoRoute,
      t('header.navigation.casino')
    );
  }, [generateBreadCrumbsItems, category, provider, casinoRoute, t]);

  if (!isRender) {
    return null;
  }

  return <BreadCrumbsMicrodata items={items} />;
};

export default CasinoBreadCrumbsMicrodata;
