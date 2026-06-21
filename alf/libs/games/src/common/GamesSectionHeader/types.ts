import { CustomSliderArrowsProps } from '../CustomSliderArrows/types';

export interface IGamesSectionHeaderClassNames {
  title?: string;
  searchGameSectionTitle?: string;
  searchGameSectionTitleWrapper?: string;
  realTimeWinsTitleWrapper?: string;
}

export type GamesSectionHeaderProps = {
  title?: string;
  viewAll?: string | null;
  onViewAllClick?: () => void;
  className?: string;
  totalGamesAmount?: number;
  classNames?: IGamesSectionHeaderClassNames;
  withSliderArrow?: boolean;
} & CustomSliderArrowsProps;
