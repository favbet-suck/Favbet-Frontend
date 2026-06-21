import { AText } from '@alf/uikit';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

export const SportItem = ({ title, logo, link = '' }) => {
  const { t } = useI18n();

  return (
    <LocalizedLink to={link} className={styles.wrapper}>
      <Icon name={logo} size="2xl" className={styles.image} />
      <AText overflow="ellipsis" breed="B" color="txt_color_1">
        {t(title)}
      </AText>
    </LocalizedLink>
  );
};
