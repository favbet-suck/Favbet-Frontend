import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { TextCopy } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { CamelizedIHallOfFameMonth } from '@namespace/games/src/types'; // TODO: remove direct import after games migrated to TS completely and games.d.ts is deleted
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

type HallOfFameHeaderProps = {
  monthsData: CamelizedIHallOfFameMonth[] | undefined;
  activeMonth: string | undefined;
  onActiveMonthChange: (month: string) => void;
};

export const HallOfFameHeader = ({
  monthsData,
  activeMonth,
  onActiveMonthChange
}: HallOfFameHeaderProps) => {
  const { t, f } = useI18n();
  const { isDesktop, isDesktopDevice } = useDeviceStore();
  const DATE_FORMATS_TYPES = f.getFormats();

  const onCopyClick = () => {
    logAction(LOG_ACTIONS.HALL_OF_FAME_SHARE_BUTTON_CLICK);
  };

  const onShareClick = () => {
    logAction(LOG_ACTIONS.HALL_OF_FAME_SHARE_BUTTON_CLICK);

    navigator.share({ url: window.location.href, title: document.title });
  };

  if (isEmpty(monthsData)) {
    return null;
  }

  return (
    <Box direction="column" gap="s">
      {!isDesktop && (
        <AText breed="BU" size="xl" color="po_txt_color_1">
          {t('web.halloffame.title')}
        </AText>
      )}
      <Box justify="between" align="center">
        <Box gap="m">
          {monthsData?.map((monthData) => {
            const isActive = monthData.month === activeMonth;
            const formattedMonth = f.localizeMonth(
              f.getDateTime({
                date: monthData.month,
                format: DATE_FORMATS_TYPES.HALL_OF_FAME_DATE,
                withTZ: false
              }).month - 1
            );

            return (
              <Box
                key={monthData.month}
                onClick={() => onActiveMonthChange(monthData.month)}
                padding="s"
                className={clsx([
                  styles.monthWrapper,
                  isActive && styles.monthWrapperActive
                ])}
              >
                <AText size="m" className={clsx([styles.month])}>
                  {formattedMonth}
                </AText>
              </Box>
            );
          })}
        </Box>

        <Box>
          {isDesktopDevice || !navigator.share ? (
            <TextCopy
              breed="B"
              size="m"
              color="po_txt_color_1"
              textDisplay={isDesktop ? t('web.halloffame.share.button') : ''}
              textCopy={window.location.href}
              onCopyClick={onCopyClick}
              textNotifyFull={t('web.halloffame.share.copied')}
              iconLeft={true}
              iconLink="icons/general/action/share"
            />
          ) : (
            <Box align="center" gap="s" onClick={onShareClick}>
              <Icon
                size="m"
                name="icons/general/action/share"
                color="po_txt_color_1"
              />
              {isDesktop && (
                <AText breed="B" size="m" color="po_txt_color_1">
                  {t('web.halloffame.share.button')}
                </AText>
              )}
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
};
