import { isEmpty } from 'lodash-es';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { Meta } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { EmptyState404 } from '../../common';
import { BasePreMatchEvents } from '../../common/BasePreMatchEvents';
import { MODE } from '../../constants';
import { useGetPathParams } from '../../hooks/useGetPathParams';

// Add this wrapper with key to force component unmount on sport change
// to restart all starting soon logic
// It's impossible to make another way
const PreMatchEventsWrapper = () => {
  const { home } = useGeneralRoutes();
  const { emptyScreenConfig } = useOtherSettings();
  const screenType = emptyScreenConfig?.sport;

  const { t, f } = useI18n();
  const { sportSlug, isSportLoaded, activeSport, category } = useGetPathParams(
    MODE.PRE_MATCH
  );

  if (isSportLoaded && !activeSport && sportSlug) {
    return (
      <EmptyState404
        imageType={screenType?.images}
        text={t(screenType?.text) || t('web.sports.noSport')}
        linkPath={screenType?.linkPath || home}
        linkText={t(screenType?.linkText) || t('home')}
      />
    );
  }

  return (
    <>
      <Meta
        replacers={[
          t('sports.title'),
          activeSport?.sportName,
          f.getDateTime().toFormat('yyyy')
        ]}
      />
      <BasePreMatchEvents
        activeSport={activeSport}
        categories={!isEmpty(category) ? [category] : []}
        key={`${sportSlug}`}
        isReady={!isEmpty(activeSport)}
      />
    </>
  );
};
export default PreMatchEventsWrapper;
