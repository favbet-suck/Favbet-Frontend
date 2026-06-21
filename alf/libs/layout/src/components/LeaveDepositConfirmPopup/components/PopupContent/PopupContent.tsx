import { type ReactElement, useEffect } from 'react';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { HTMLSnippet } from '@namespace/snippets';

import styles from './index.module.css';

type PopupSection = {
  title?: string;
  description?: string;
  image?: string;
  color?: string;
};

type Props = {
  sections: PopupSection[];
};

export const PopupContent = ({ sections }: Props): ReactElement => {
  const { t } = useI18n();

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  return (
    <Box direction="column" className={styles.wrapper}>
      {sections.map(({ title, description, image, color }, index) => (
        <Box
          key={title ?? `${index}`}
          align="center"
          className={styles.container}
        >
          <Box className={styles.headLine} style={{ backgroundColor: color }} />
          <Box direction="column" margin="0 xs 0 0">
            {title ? (
              <AText
                size="l"
                breed="BU"
                color="txt_color_3"
                className={styles.title}
              >
                {t(title)}
              </AText>
            ) : null}
            {description ? <HTMLSnippet snippetId={description} /> : null}
          </Box>
          {image ? <img src={image} className={styles.image} alt="" /> : null}
        </Box>
      ))}
    </Box>
  );
};
