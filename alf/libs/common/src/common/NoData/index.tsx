import { ReactElement } from 'react';
import { AText } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { useGetThemeConfig } from '@namespace/themes';

import styles from './index.module.css';

type NoDataProps = {
  className?: string;
  customKey?: string;
  imgNameProps?: string;
};

export const NoData = ({
  className = '',
  customKey,
  imgNameProps = 'general/looking_for'
}: NoDataProps): ReactElement => {
  const { t } = useI18n();

  const { config = {} } = useGetThemeConfig('NoData');

  const { imgName } = config;

  return (
    <div className={`${styles.wrap} ${className}`}>
      <Image
        name={imgName || imgNameProps}
        className={styles.img}
        alt="there is no data"
      />
      <AText
        transform="uppercase"
        size="m"
        align="center"
        className={styles.text}
      >
        {t(customKey || 'personalOffice.noData.text')}
      </AText>
    </div>
  );
};
