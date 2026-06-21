import { asyncAttempt } from '@namespace/helpers';
import { Icon } from '@namespace/icons2';
import { sportsbookActions } from '@namespace/sports/src/store';
import { useIsLoggedIn } from '@namespace/user/src/store';

const { SAVE_FAVORITE_SPORT, REMOVE_FAVORITE_SPORT, FETCH_FAVORITES } =
  sportsbookActions;

export const PinIcon = ({
  isPinned,
  sportId
}: {
  isPinned: boolean;
  sportId: number;
}) => {
  const isLoggedIn = useIsLoggedIn();

  const toggleFavouriteSport = async (
    e: React.MouseEvent<SVGSVGElement, MouseEvent>
  ) => {
    e.stopPropagation();
    e.preventDefault();
    const action = isPinned ? REMOVE_FAVORITE_SPORT : SAVE_FAVORITE_SPORT;

    const [, result] = await asyncAttempt(action, { sportId });

    if (result?.status === 'success') {
      FETCH_FAVORITES();
    }
  };

  if (!isLoggedIn) {
    return null;
  }

  return (
    <Icon
      name="icons/general/state/pushpin"
      size="m"
      color={isPinned ? 'state_favorite' : 'line_color_2'}
      onClick={toggleFavouriteSport}
    />
  );
};
