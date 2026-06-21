import { ResponsibleGambling as CoreResponsibleGambling } from '@namespace/responsible-gambling';

import styles from './index.module.css';

const ResponsibleGambling = ({ id }: { id: string }) => (
  <CoreResponsibleGambling id={id} customClassName={styles.wrapper} />
);

export default ResponsibleGambling;
