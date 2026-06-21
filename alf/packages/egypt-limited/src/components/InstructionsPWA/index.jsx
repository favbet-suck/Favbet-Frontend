import { CoreInstructionsPWA } from '@namespace/native-app';

import styles from './index.module.css';

export const InstructionsPWA = (props) => {
  return (
    <CoreInstructionsPWA
      classNames={{
        closeClassName: styles.close,
        countClassName: styles.count,
        containerClassName: styles.container
      }}
      {...props}
    />
  );
};
