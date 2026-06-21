import { isEmpty } from 'lodash-es';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { Meta } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { EmptyState404 } from '../../common';
import { BasePreMatchEvents } from '../../common/BasePreMatchEvents';
import { LINE_KEY } from '../../constants';
import { useCyberSportGetPathParams } from '../../hooks/useCyberSportGetPathParams';
import { useGetActualCyberSportCategory } from '../../hooks/useGetActualCyberSportCategory';
import { useSportsbookStore } from '../../store';

// TODO this is used both for single category and for all categories in "all" page. Need to refactor it.
const CyberSportPreMatchCategoryEventsInner = ({ id }) => {
  const { t, f } = useI18n();
  const { activeSport, category, isAllSports, isFavorites } =
    useCyberSportGetPathParams();
  const categories = useGetActualCyberSportCategory();
  const { cyberSport } = useGeneralRoutes();
  const isReady = useSportsbookStore('isTournamentCategoryReady');
  const { emptyScreenConfig } = useOtherSettings();
  const screenType = emptyScreenConfig?.cybersportCategory;

  const lineKey = [
    LINE_KEY.CYBERSPORT_PRE_MATCH,
    activeSport?.sportId,
    category?.categoryId
  ]
    .filter(Boolean)
    .join('-');

  if (isReady && isEmpty(category) && !isAllSports && !isFavorites) {
    return (
      <EmptyState404
        imageType={screenType?.images}
        linkPath={screenType?.linkPath || cyberSport}
        text={t(screenType?.text) || t('web.sports.noCategory')}
        linkText={
          t(screenType?.linkText) || t('web.sportsbook.cybersport.emptystate')
        }
      />
    );
  }

  return (
    <>
      <Meta
        replacers={[
          activeSport?.sportName,
          categories?.[0]?.categoryName,
          f.getDateTime().toFormat('yyyy')
        ]}
      />
      <BasePreMatchEvents
        lineKey={lineKey}
        activeSport={activeSport}
        categories={categories}
        id={id}
        isReady={!!activeSport}
      />
    </>
  );
};

// todo refactor this "unmount" logic away - I think there's a better way to do this
// Add this wrapper with key to force component unmount on sport change
// to restart all starting soon logic
// It's impossible to make another way
export const CyberSportPreMatchCategoryEvents = (props) => {
  const { activeSport } = useCyberSportGetPathParams();
  const categories = useGetActualCyberSportCategory();
  const { sportId } = activeSport || {};
  const { categoryId = '' } = categories[0] || {};

  return (
    <CyberSportPreMatchCategoryEventsInner
      {...props}
      key={`${sportId}-${categoryId}`}
    />
  );
};
