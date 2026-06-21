import { memo } from 'react';
import { SportIconId } from '../../../types';
import { getSportIcon } from '../../utils/getSportIcon';
import { Icon, IconProps } from '../Icon';

type Props = Omit<IconProps, 'name'> & {
  sportId: SportIconId;
  [x: string]: unknown;
};

export const SportIcon = memo(({ sportId, ...props }: Props) => {
  const iconName = getSportIcon(sportId);

  return <Icon name={iconName} {...props} />;
});
