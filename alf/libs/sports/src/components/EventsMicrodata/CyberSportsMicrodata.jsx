import { useComponentConfig } from '@namespace/cms';
import { IS_PRERENDER } from '@namespace/helpers';
import { LINE_KEY } from '../../constants';
import { useCyberSportGetPathParams } from '../../hooks/useCyberSportGetPathParams';
import { EventsMicrodata } from './EventsMicrodata';

export const CyberSportsMicrodata = () => {
  const { isPrerenderOnly = true } = useComponentConfig();
  const { isAllSports, activeSport, category, tournament } =
    useCyberSportGetPathParams();
  const isRender = !isPrerenderOnly || (isPrerenderOnly && IS_PRERENDER);

  if (!isRender) {
    return null;
  }

  const { sportId } = activeSport || {};
  const { categoryId } = category || {};
  const { tournamentId } = tournament || {};
  const lineKey = isAllSports
    ? `${LINE_KEY.POPULAR_BETS}-${sportId}`
    : [LINE_KEY.CYBERSPORT_PRE_MATCH, sportId, tournamentId || categoryId]
        .filter(Boolean)
        .join('-');

  return <EventsMicrodata lineKey={lineKey} />;
};
