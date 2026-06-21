import { isEmpty } from 'lodash-es';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { BasePreMatchEvents } from '../../common/BasePreMatchEvents';
import { EmptyState404 } from '../../common/EmptyState404';
import { useGetPathParams } from '../../hooks/useGetPathParams';

// Add this wrapper with key to force component unmount on sport change
// to restart all starting soon logic
// It's impossible to make another way
export const PreMatchEventsForEventDetails = () => {
  const { home } = useGeneralRoutes();
  const { t } = useI18n();
  const { sportSlug, isSportLoaded, activeSport, category } =
    useGetPathParams();
  const { emptyScreenConfig } = useOtherSettings();
  const screenType = emptyScreenConfig?.sport;

  if (isSportLoaded && !activeSport && sportSlug) {
    return (
      <EmptyState404
        imageType={screenType?.images}
        Link={LocalizedLink}
        text={t(screenType?.text) || t('web.sports.noSport')}
        linkPath={screenType?.linkPath || home}
        linkText={t(screenType?.linkText) || t('home')}
      />
    );
  }

  return (
    <BasePreMatchEvents
      activeSport={activeSport}
      categories={!isEmpty(category) ? [category] : []}
      key={`${sportSlug}`}
      isReady={!isEmpty(activeSport)}
    />
  );
};
