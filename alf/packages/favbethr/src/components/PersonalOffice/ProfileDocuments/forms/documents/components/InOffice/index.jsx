import { AText, Box, Link } from '@alf/uikit';
import { LocalizedLink, useI18n } from '@namespace/i18n';

import styles from './index.module.css';

const InOffice = () => {
  const { t } = useI18n();

  return (
    <Box direction="column" align="center" gap="4px">
      <AText
        align="center"
        size="m"
        transform="lowercase"
        color="Office-po_txt_color_1"
      >
        {t('web.personaloffice.documents.office.info')}
      </AText>

      <Link
        Component={LocalizedLink}
        to="https://www.favbet.hr/hr/poslovnice"
        color="txt_link"
        className={styles.link}
      >
        {t('web.personaloffice.documents.office.list')}
      </Link>
    </Box>
  );
};

export default InOffice;
