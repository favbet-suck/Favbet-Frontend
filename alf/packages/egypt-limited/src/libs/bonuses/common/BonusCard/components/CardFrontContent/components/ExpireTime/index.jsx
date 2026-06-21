import { AText, Box } from '@alf/uikit';
import { DATE_FORMATS_TYPES, useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const ExpireTime = ({ expireTime, className, isShowLabel = true }) => {
  const { f, t } = useI18n();

  const time = f
    .getDateTime({ date: expireTime })
    ?.toFormat(DATE_FORMATS_TYPES.BONUSES_DATE_FORMAT);

  if (!time) {
    return null;
  }

  return (
    <Box
      justify={isShowLabel ? 'between' : 'end'}
      className={styles.expireTimeWrapper}
    >
      {isShowLabel && (
        <AText color="po_txt_color_1" breed="R" size="s">
          {t('web.personalOffice.bonuses.expireTime')}
        </AText>
      )}
      <Box justify="end" className={className}>
        <Box align="center" justify="center" className={styles.wrapper}>
          <AText color="po_txt_color_1" breed="BU" size="l">
            {time}
          </AText>
        </Box>
      </Box>
    </Box>
  );
};
