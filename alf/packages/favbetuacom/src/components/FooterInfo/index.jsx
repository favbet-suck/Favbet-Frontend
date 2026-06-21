import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { FooterClock } from '@namespace/layout';

import styles from './index.module.css';

const IMAGE_PROPS = {
  width: '127px',
  height: '34px'
};

const PATH = '/minio/footer/snippets/';

// TODO: Replace this component with HTML Snippet
export const FooterInfo = () => {
  return (
    <Box align="center" gap="ms">
      <FooterClock color="footer_txt_2" />
      <img
        {...IMAGE_PROPS}
        alt="regulations-dark"
        src={`${PATH}gamble-aware-dark.svg`}
        className={clsx(styles.image, styles.imageDark)}
      />
      <img
        {...IMAGE_PROPS}
        alt="regulations-light"
        src={`${PATH}gamble-aware-light.svg`}
        className={clsx(styles.image, styles.imageLight)}
      />
    </Box>
  );
};
