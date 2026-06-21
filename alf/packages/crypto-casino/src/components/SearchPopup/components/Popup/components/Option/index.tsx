import { AText, Box, Radio } from '@alf/uikit';
import { ItemIcon } from '@namespace/navigation-menu';

import styles from './index.module.css';

export const Option = ({
  icon,
  label,
  className,
  onClick,
  isActive
}: {
  icon: string;
  label: string;
  className?: string;
  onClick?: () => void;
  isActive?: boolean;
}) => (
  <Box align="center" justify="between" className={className} onClick={onClick}>
    <Box gap="mxxs" align="center">
      <ItemIcon
        icon={icon}
        label={label}
        classNames={{ wrapper: styles.optionIcon }}
      />
      <AText breed="B" size="m">
        {label}
      </AText>
    </Box>
    <Radio checked={isActive} size="m" />
  </Box>
);
