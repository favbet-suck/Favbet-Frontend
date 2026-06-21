import { GameTagsType } from '../../../types';

export interface IGameTagsProps {
  tags: string[];
  className?: string;
  gameTags?: GameTagsType;
  classNames?: {
    tagsWrapperClassName?: string;
    tagsContainerClassName?: string;
    tagIconWrapperClassName?: string;
    tagIconClassName?: string;
  };
}
