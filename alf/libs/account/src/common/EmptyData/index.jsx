import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';

import styles from './index.module.css';

const EmptyData = ({
  className = '',
  emptyClassName = {},
  imgName = 'general/no_data'
}) => {
  const { t } = useI18n();

  const {
    customIconClass = '',
    customTextClass = '',
    emptyWrapperClass = ''
  } = emptyClassName;

  return (
    <Box
      direction="column"
      justify="start"
      align="center"
      top="xxl"
      className={clsx([styles.noData, className, emptyWrapperClass])}
    >
      <Image
        data-role="empty-data-img"
        name={imgName}
        className={clsx([styles.icon, customIconClass])}
        alt="{t('personalOffice.noData.text')}"
      />
      <AText
        data-role="empty-data-text"
        align="center"
        transform="uppercase"
        size="m"
        color="po_txt_color_3"
        className={clsx([styles.text, customTextClass])}
      >
        {t('personalOffice.noData.text')}
      </AText>
    </Box>
  );
};

export default EmptyData;
