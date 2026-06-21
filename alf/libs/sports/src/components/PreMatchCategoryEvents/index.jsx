import { isEmpty } from 'lodash-es';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms/src';
import { Meta } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { BasePreMatchEvents } from '../../common/BasePreMatchEvents';
import { EmptyState404 } from '../../common/EmptyState404';
import { LINE_KEY, MODE } from '../../constants';
import { useGetPathParams } from '../../hooks/useGetPathParams';
import { useSportsbookStore } from '../../store';

export const PreMatchCategoryEvents = () => {
  const { home } = useGeneralRoutes();
  const { t, f } = useI18n();
  const { isSportLoaded, activeSport, sportSlug, category, categoryId } =
    useGetPathParams(MODE.PRE_MATCH);
  const { emptyScreenConfig } = useOtherSettings();
  const screenType = emptyScreenConfig?.category;

  const isReady = useSportsbookStore('isTournamentCategoryReady');

  if (
    (isReady && isEmpty(category)) ||
    (isSportLoaded && !activeSport && sportSlug) ||
    (!categoryId && !window.IS_SSR)
  ) {
    return (
      <EmptyState404
        imageType={screenType?.images}
        text={t(screenType?.text) || t('web.sports.noCategory')}
        linkPath={screenType?.linkPath || home}
        linkText={t(screenType?.linkText) || t('home')}
      />
    );
  }

  return (
    category && (
      <>
        <Meta
          replacers={[
            t('sports.title'),
            activeSport?.sportName,
            category.categoryName,
            f.getDateTime().toFormat('yyyy')
          ]}
        />
        <BasePreMatchEvents
          activeSport={activeSport}
          categories={category ? [category] : []}
          key={`${categoryId}`}
          lineKey={`${LINE_KEY.PRE_MATCH}-${categoryId}`}
          isReady={isReady && !isEmpty(category)}
        />
      </>
    )
  );
};
