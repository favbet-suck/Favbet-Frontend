import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const TitleAndDate = ({
  title,
  publishingDate
}: {
  title: string | null;
  publishingDate: string | null;
}) => {
  const { f } = useI18n();
  const DATE_FORMATS_TYPES = f.getFormats();

  if (!title && !publishingDate) {
    return null;
  }

  return (
    <Box className={styles.wrapper}>
      <AText className={styles.title} breed="BU" size="2xl">
        {title}
      </AText>
      <AText className={styles.date} breed="B" size="xl">
        {f
          .getDateTime({ date: publishingDate! })
          .toFormat(DATE_FORMATS_TYPES.API)}
      </AText>
    </Box>
  );
};
