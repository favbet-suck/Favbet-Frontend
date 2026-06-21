import React from 'react';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { DEFAULT_GAMES_TAG_BACKGROUND } from '../../constants';
import { IProviderTagProps } from './types';

import styles from './index.module.css';

// to-check tagsConfig type after cms moved to ts
const ProviderTag: React.FC<IProviderTagProps> = ({ tag = '', tagsConfig }) => {
  const { t } = useI18n();

  if (!tag) {
    return null;
  }

  const { tagBackground = DEFAULT_GAMES_TAG_BACKGROUND } =
    tagsConfig?.[tag] || {};

  return (
    <Box
      data-role="provider-tag-text-wrapper"
      style={{ background: tagBackground }}
      className={styles.providerTagTextWrapper}
    >
      <AText
        className={styles.label}
        color="txt_color_4"
        align="center"
        breed="BU"
        size="2xs"
        data-role="provider-tag-text"
      >
        {t(`web.providers.tag.${tag}`)}
      </AText>
    </Box>
  );
};

export default ProviderTag;
