import { useMemo } from 'react';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const WelcomePackItemLabel = ({
  data,
  SnippetComponent,
  affiliateId
}) => {
  const { t } = useI18n();
  const { webNameKey, snippetByAffiliateId, defaultSnippet } = data;

  const currentSnippet = useMemo(
    () =>
      snippetByAffiliateId.find(({ affid }) => affid.includes(affiliateId))
        ?.snippet || defaultSnippet,
    [affiliateId, defaultSnippet, snippetByAffiliateId]
  );

  return (
    <Box justify="between" align="center" className={styles.container}>
      <Box direction="column" gap="xs">
        <AText color="po_txt_color_1" size="s" breed="BU">
          {t(webNameKey)}
        </AText>
        {SnippetComponent && <SnippetComponent snippetId={currentSnippet} />}
      </Box>
    </Box>
  );
};
