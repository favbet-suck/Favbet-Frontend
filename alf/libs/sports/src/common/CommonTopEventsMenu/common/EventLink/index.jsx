import { useEventLink } from '../../../../hooks/useEventLink';
import { CommonTopEventsLink } from '../CommonTopEventsLink';

export const EventLink = ({
  growsMap,
  growIndex,
  isShowImages,
  classNames = {},
  event = {},
  icon,
  presetId,
  translation,
  onClick
}) => {
  const { eventId } = event;
  const link = useEventLink({ eventId, isTopEvents: true });

  return (
    <CommonTopEventsLink
      classNames={classNames}
      growsMap={growsMap}
      growIndex={growIndex}
      isShowImages={isShowImages}
      icon={icon}
      presetId={presetId}
      translation={translation}
      link={link}
      onClick={onClick}
    />
  );
};
