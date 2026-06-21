import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';

import styles from './index.module.css';

type MethodCardProps = {
  isActive?: boolean;
  setActiveMethod: () => void;
  name: string;
  icon: string;
  type: string;
};

export const MethodCard = ({
  isActive = false,
  setActiveMethod,
  name,
  icon,
  type
}: MethodCardProps) => {
  return (
    <Box
      className={clsx(styles.cardWrapper, isActive && styles.active)}
      align="center"
      gap="s"
      onClick={setActiveMethod}
    >
      <img
        src={`/minio/payadmitIcons/${icon || type.toLowerCase()}.svg`}
        alt={name}
      />
      <AText color="txt_color_1">{name}</AText>
    </Box>
  );
};
