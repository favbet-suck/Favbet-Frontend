import React from 'react';
import { AText, Box } from '@alf/uikit';
import { useConfig } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import Snippet from '../Snippet';
import { SnippetWrapperProps } from './types';

import styles from './index.module.css';

const SnippetWrapper: React.FC<SnippetWrapperProps> = ({
  id,
  isFooter,
  isCustomFooter,
  config
}) => {
  const { config: pageConfig } = useConfig(id);
  const mergedConfig = { ...config, ...pageConfig };
  const title = mergedConfig?.title || '';
  const snippetId = mergedConfig?.id || '';
  const { t } = useI18n();

  if (title) {
    return (
      <Box className={styles.wrapper}>
        <Box direction="column" className={styles.page}>
          <AText
            breed="BU"
            size="xl"
            color="po_txt_color_4"
            className={styles.header}
          >
            {t(title)}
          </AText>
          <Box className={styles.content}>
            <Snippet snippetId={snippetId} />
          </Box>
        </Box>
      </Box>
    );
  }

  return (
    <Snippet
      className={`${isFooter ? styles.footerSnippet : ''}`}
      classNameForShadowRoot={isCustomFooter ? 'customFooter' : ''}
      snippetId={snippetId}
    />
  );
};

export default SnippetWrapper;
