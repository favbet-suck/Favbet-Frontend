import { FC } from 'react';
import clsx from 'clsx';
import { Box, InfoMessage } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import SetLimitForm from '../../../SetLimitForm';
import { ExpiredInfoProps, SaveLimitsArgs } from '../../types';

import styles from './index.module.css';

type MainContentProps = SaveLimitsArgs & {
  showCustomFormInfo: boolean;
  onSubmit: (data: SaveLimitsArgs) => void;
  changeAllowedFrom: number | null;
  mainContentClassName?: string;
  expiredInfoProps?: ExpiredInfoProps;
};

export const MainContent: FC<MainContentProps> = ({
  showCustomFormInfo,
  onSubmit,
  changeAllowedFrom,
  mainContentClassName,
  expiredInfoProps,
  ...limitProps
}) => {
  const { t, f } = useI18n();
  const DATE_FORMATS_TYPES = f.getFormats();

  const currentTimeInSeconds = Math.floor(Date.now() / 1000);
  const isChangeAllowedFromExpired =
    !changeAllowedFrom || changeAllowedFrom - currentTimeInSeconds < 0;

  const date = changeAllowedFrom
    ? f
        .getDateTime({
          date: new Date(changeAllowedFrom).getTime()
        })
        .toFormat(DATE_FORMATS_TYPES.LIMIT_GAME_ACTIVITY_TIME)
    : '';

  return (
    <Box
      direction="column"
      className={clsx(styles.wrapper, mainContentClassName)}
      gap="ms"
    >
      <Box
        className={clsx(showCustomFormInfo && styles.customInfo)}
        padding={showCustomFormInfo ? 'm' : ''}
      >
        <InfoMessage
          {...(showCustomFormInfo
            ? { color: 'txt_color_1' }
            : { icon: 'info' })}
        >
          {t('web.responsiblegambling.gamingactivity.form.info')}
        </InfoMessage>
      </Box>
      {!isChangeAllowedFromExpired && (
        <Box justify="center">
          <InfoMessage
            {...(expiredInfoProps || {
              className: styles.fromDateInfo,
              color: 'notification_txt_color_1',
              align: 'center',
              breed: 'B'
            })}
          >
            {t('web.responsiblegambling.gamingactivity.changingavaliability', [
              date
            ])}
          </InfoMessage>
        </Box>
      )}
      <SetLimitForm
        onSubmit={onSubmit}
        currencyClassName={styles.currency}
        {...limitProps}
      />
    </Box>
  );
};
