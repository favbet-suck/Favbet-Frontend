import { IGameWrapperProps } from '../../types';
import { GameItem } from '../GameItem';

// used on casino pages for wide games - casino / casino live / instant games. depends on casino settings for each type
// FYI: no external usage for now

interface IWideGameWrapperInternalProps extends IGameWrapperProps {
  isMobileGridView: boolean;
}

export const WideGameWrapperInternal: React.FC<
  IWideGameWrapperInternalProps
> = ({ game, className, isMobileGridView, index, ...rest }) => {
  return (
    <GameItem
      style={{
        gridRow: (isMobileGridView ? index * 3 : index) + 1
      }}
      isWideGame={true}
      className={className}
      game={game}
      index={`wide-${index + 1}`}
      {...rest}
    />
  );
};
