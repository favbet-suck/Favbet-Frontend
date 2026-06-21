import { useContext } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { PageContext, useGeneralRoutes } from '@namespace/cms';
import { setLocalStorageValue } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { HTMLSnippet } from '@namespace/snippets';
import { LOCAL_STORAGE_KEYS } from '../../constants';

import styles from './index.module.css';

const TermsAndConditions = ({ id }) => {
  const { push } = useHistory();
  const { page } = useContext(PageContext);
  const { components = {} } = page;
  const { config = {} } = components[id] || {};
  const { snippetId } = config;
  const { t } = useI18n();
  const { home } = useGeneralRoutes();

  const setTermsAndConditions = () => {
    setLocalStorageValue(LOCAL_STORAGE_KEYS.TERMS_AND_CONDITIONS, 1, {
      expires: 365
    });
    push(home);
  };

  return (
    <Box
      direction="column"
      padding="ms"
      justify="center"
      align="center"
      className={styles.wrapper}
    >
      <Box className={styles.title} padding="0 ms" align="center">
        {t('termsAndConditions.title')}
      </Box>
      <Box className={styles.content} direction="column" padding="ms">
        <HTMLSnippet snippetId={snippetId} />
        <Box justify="center">
          <Button
            onClick={setTermsAndConditions}
            size="l"
            intent="quaternary"
            fullWidth={false}
            className={styles.button}
          >
            <AText
              breed="BU"
              size="m"
              color="btn_primary_txt_color_1"
              className={styles.buttonInfo}
            >
              {t('termsAndConditions.accept')}
            </AText>
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default TermsAndConditions;
