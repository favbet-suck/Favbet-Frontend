import { AText, Box } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink } from '@namespace/i18n';
import { Tag } from '../../../../types';

import styles from './index.module.css';

export const TagsList = ({ tags }: { tags: Tag[] }) => {
  const { blog } = useGeneralRoutes();
  if (!tags.length) {
    return null;
  }

  return (
    <Box className={styles.tagsList}>
      {tags.map((tag) => (
        <AText
          key={tag.slug}
          className={styles.tag}
          breed="B"
          size="xl"
          component={LocalizedLink}
          to={`${blog}/?tag=${tag.slug}`}
        >
          {tag.title}
        </AText>
      ))}
    </Box>
  );
};
