import { AText, Box } from '@alf/uikit';

import styles from './index.module.css';

const Section = ({ title = '', className = '', children }) => (
  <Box direction="column" className={className}>
    {title && (
      <AText breed="R" size="m" color="po_txt_color_1" className={styles.title}>
        {title}
      </AText>
    )}
    <Box direction="column">{children}</Box>
  </Box>
);

export default Section;
