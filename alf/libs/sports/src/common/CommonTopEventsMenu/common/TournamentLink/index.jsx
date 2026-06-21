import { useGeneralRoutes } from '@namespace/cms';
import { CommonTopEventsLink } from '../CommonTopEventsLink';

export const TournamentLink = ({
  growsMap,
  growIndex,
  classNames = {},
  isShowImages,
  icon,
  presetId,
  translation,
  onClick
}) => {
  const { topEvents: topEventsRoute } = useGeneralRoutes();

  return (
    <CommonTopEventsLink
      classNames={classNames}
      growsMap={growsMap}
      growIndex={growIndex}
      isShowImages={isShowImages}
      icon={icon}
      presetId={presetId}
      translation={translation}
      link={`${topEventsRoute}/${presetId}`}
      onClick={onClick}
    />
  );
};
