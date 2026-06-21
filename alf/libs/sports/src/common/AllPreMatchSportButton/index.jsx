import { useThemeComponents } from '@namespace/themes';
import { BaseAllPreMatchSportButton } from './BaseAllPreMatchSportButton';

export const AllPreMatchSportButton = ({ sport = {} }) => {
  const { GoToAllPreMatchSportButton = BaseAllPreMatchSportButton } =
    useThemeComponents();
  return <GoToAllPreMatchSportButton sport={sport} />;
};
