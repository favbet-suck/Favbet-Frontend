import { ReactElement, useCallback, useMemo } from 'react';
import clsx from 'clsx';
import { Box, Select, SELECT_TYPE } from '@alf/uikit';
import {
  SelectContentSize,
  SelectOnChangeDataType,
  SelectProps
} from '@alf/uikit/src/components/Select/types';
import { useFetchTimeZones, useI18n, useI18nStore } from '@namespace/i18n';
import { i18nActions } from '@namespace/i18n/src/store/actions';
import { COLOR_SCHEME } from '@namespace/themes';

import styles from './index.module.css';

const { CHANGE_TIMEZONE } = i18nActions;

type TimeZoneItem = {
  timezoneDiff: number;
  timezoneCode: string;
  timezoneName: string;
};

type TimeZoneSwitcherProps = {
  switcherClassName?: string;
  contentSize?: SelectContentSize;
  arrowSize?: SelectProps['arrowSize'];
  selectSize?: SelectProps['size'];
  additionalContentStyles?: SelectProps['additionSelectContentStyle'];
  customTriggerClassNames?: {
    className?: string;
  };
};

export const TimeZoneSwitcher = ({
  switcherClassName = '',
  contentSize,
  arrowSize,
  selectSize = 'xs',
  additionalContentStyles,
  customTriggerClassNames
}: TimeZoneSwitcherProps): ReactElement => {
  const { className: customTriggerClassName = '' } =
    customTriggerClassNames || {};
  useFetchTimeZones();
  const { timeZones, timezone } = useI18nStore(['timezone', 'timeZones']);
  const { f } = useI18n();
  const DATE_FORMATS_TYPES = f.getFormats();

  const validTimezoneCode = timeZones.find((i) => i.timezoneCode === timezone)
    ? timezone
    : timeZones.find((i) => i.timezoneDiff === f.getDateTime().offset * 60)
        ?.timezoneCode;

  const timeZonesOptions = useMemo(
    () =>
      timeZones.map(
        ({ timezoneDiff, timezoneCode, timezoneName }: TimeZoneItem) => {
          const offset = timezoneDiff / 3600;
          const value =
            offset > 0 ? `UTC+${Math.abs(offset)}` : `UTC-${Math.abs(offset)}`;
          return {
            value: timezoneCode,
            title: `${f
              .getDateTime()
              .setZone(timezoneCode)
              .toFormat(
                DATE_FORMATS_TYPES.HOURS_MINUTES
              )} (${value}) ${timezoneName}`
          };
        }
      ),
    [timeZones, f, DATE_FORMATS_TYPES.HOURS_MINUTES]
  );

  const onTimeZoneChange = useCallback(({ value }: SelectOnChangeDataType) => {
    if (value == null) {
      return;
    }
    CHANGE_TIMEZONE(String(value));
  }, []);

  return (
    <Box align="center" className={`${switcherClassName} ${styles.switcher}`}>
      <Select
        data-role="time-zone-switcher"
        options={timeZonesOptions}
        onChange={onTimeZoneChange}
        value={validTimezoneCode}
        isDesktop={true}
        size={selectSize}
        contentSize={contentSize}
        arrowSize={arrowSize}
        additionalPopoverStyle={styles.contentWrap}
        additionSelectStyles={{
          triggerContentClass: clsx(
            styles.triggerContent,
            customTriggerClassName
          ),
          triggerContentTitleClass: styles.triggerContentTitle
        }}
        additionSelectOptionStyle={{ item: styles.item }}
        additionSelectContentStyle={clsx(
          styles.contentStyle,
          additionalContentStyles
        )}
        selectType={SELECT_TYPE.ADDITIONAL}
        intentType={COLOR_SCHEME.SECONDARY}
      />
    </Box>
  );
};
