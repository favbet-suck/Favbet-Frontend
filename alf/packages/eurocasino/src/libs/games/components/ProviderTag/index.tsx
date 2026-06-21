import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { DEFAULT_GAMES_TAG_BACKGROUND } from '../../constants';

import styles from './index.module.css';

type ProviderTagProps = {
  tag: string;
  tagsConfig?: Record<string, { tagBackground?: string }>;
};

const ProviderTag = ({ tag, tagsConfig = {} }: ProviderTagProps) => {
  const { t } = useI18n();
  const { tagBackground = DEFAULT_GAMES_TAG_BACKGROUND } =
    tagsConfig[tag] || {};

  if (!tag) {
    return null;
  }

  return (
    <Box
      align="center"
      justify="center"
      className={styles.wrapper}
      style={{ background: tagBackground }}
    >
      <AText
        className={styles.label}
        color="tag_txt_1"
        align="center"
        breed="BU"
        size="xs"
      >
        {t(`web.providers.tag.${tag}`)}
      </AText>
    </Box>
  );
};

export default ProviderTag;
