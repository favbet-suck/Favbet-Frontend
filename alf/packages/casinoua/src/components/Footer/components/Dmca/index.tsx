import { Box } from '@alf/uikit';

import styles from './index.module.css';

const Dmca = () => {
  return (
    <Box>
      <div id="DMCA-badge">
        <a
          href="http://www.dmca.com/Protection/Status.aspx?ID=e6723b96-4b89-4b91-97e9-9f9693f91369&refurl=https://casino.ua/"
          title="DMCA.com Protection Status"
        >
          <img
            src="/images/footer/DMCAprotected.png"
            alt="DMCA.com Protection Status"
            className={styles.dmcaImage}
          />
        </a>
      </div>
    </Box>
  );
};

export default Dmca;
