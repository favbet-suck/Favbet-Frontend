import { JackpotBannerOneLevelProps } from '../../types';
import { JackpotContainerWrapper } from '../JackpotContainerWrapper';

export const JackpotBannerOneLevel = ({
  children
}: JackpotBannerOneLevelProps) => {
  return (
    <JackpotContainerWrapper jackpotLevelsAmount={1}>
      {children}
    </JackpotContainerWrapper>
  );
};
