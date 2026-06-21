import { useCallback, useMemo } from 'react';
import { DateTime } from 'luxon';
import { Box, DatePicker, Select } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { COLOR_SCHEME } from '@namespace/themes';
import { IS_WIDGET } from '@namespace/widget';

import styles from './index.module.css';

type Option = {
  id: number;
  name: string;
};

type SelectOption = {
  value: number;
  title: string;
};

type FiltersProps = {
  date: string;
  sport: Option;
  sportsNames: Option[];
  category: Option;
  categories: Option[];
  tournament: Option;
  tournaments: Option[];
  onDateChange: (date: string) => void;
  onSportChange: (option: Option) => void;
  onCategoryChange: (option: Option) => void;
  onTournamentChange: (option: Option) => void;
  provider?: string;
  filterClassNames?: {
    filtersContainer?: string;
    datePickerWrapper?: string;
    datePickerClassName?: string;
  };
};

const formatOptions = (options: Option[] = []) =>
  options.map(({ id, name }) => ({ value: id, title: name }));

const Filters = ({
  date,
  sport = {
    id: 0,
    name: ''
  },
  sportsNames = [],
  category = {
    id: 0,
    name: ''
  },
  categories = [],
  tournament = {
    id: 0,
    name: ''
  },
  tournaments = [],
  onDateChange,
  onSportChange,
  onCategoryChange,
  onTournamentChange,
  provider,
  filterClassNames = {}
}: FiltersProps) => {
  const {
    filtersContainer = '',
    datePickerWrapper = '',
    datePickerClassName = ''
  } = filterClassNames;
  const { f, timezone, t } = useI18n();
  const DATE_FORMATS_TYPES = f.getFormats();

  const { isDesktop } = useDeviceStore();

  const sportsOptions = formatOptions(sportsNames);
  const categoriesOptions = formatOptions(categories);
  const tournamentsOptions = formatOptions(tournaments);

  const handleDateChange = useCallback(
    (newDate: DateTime | null) =>
      onDateChange(
        f
          .getDateTime({ date: newDate, withTZ: false })
          .toFormat(
            provider ? DATE_FORMATS_TYPES.API_WITH_TIME : DATE_FORMATS_TYPES.API
          )
      ),
    [timezone, onDateChange, DATE_FORMATS_TYPES.API_WITH_TIME]
  );

  const handleSelectChange =
    (
      onChange: (option: Option) => void,
      options: SelectOption[],
      selectedId: number
    ) =>
    ({ value: optionsId }: { value: number | string | null }) => {
      // optionsId can be 0 for "All", "Category", "Tournament" option
      if (optionsId == null) {
        return;
      }

      const foundOption = options.find(
        ({ value: optionValue }) =>
          optionValue.toString() === optionsId.toString()
      );

      if (!foundOption) {
        return;
      }

      const { value: id, title: name } = foundOption;

      if (selectedId !== id) {
        onChange({ id, name });
      }
    };

  const sportsValue = useMemo(
    () => sportsOptions.find((option) => option.value === sport.id),
    [sport, sportsOptions]
  );

  const categoriesValue = useMemo(
    () => categoriesOptions.find((option) => option.value === category.id),
    [category, categoriesOptions]
  );

  return (
    <Box className={`${styles.filtersContainer} ${filtersContainer}`}>
      <Box
        className={`${styles.datePickerWrapper} ${datePickerWrapper}`}
        data-role="results-filters-date"
      >
        <DatePicker
          date={f
            .getDateTime({
              date,
              format: provider
                ? DATE_FORMATS_TYPES.API_WITH_TIME
                : DATE_FORMATS_TYPES.API,
              withTZ: false
            })
            .toJSDate()}
          onChange={handleDateChange}
          disabledSuccess={true}
          variant={IS_WIDGET ? 'inline' : 'dialog'}
          inputClassName={datePickerClassName}
          format={DATE_FORMATS_TYPES.dd_MM_yyyy}
          maxDate={f.getDateTime().toJSDate()}
          intentType={COLOR_SCHEME.SECONDARY}
          okLabel={t('datePicker.ok')}
          cancelLabel={t('datePicker.cancel')}
        />
      </Box>
      {sportsValue?.title && (
        <Box className={styles.filterSelectWrapperS}>
          <Select
            options={sportsOptions}
            size="s"
            className={styles.select}
            onChange={handleSelectChange(
              onSportChange,
              sportsOptions,
              sport.id
            )}
            value={sport.id}
            isDesktop={isDesktop}
            intentType={COLOR_SCHEME.SECONDARY}
            data-role="results-filters-sports"
          />
        </Box>
      )}
      {categoriesValue?.title && (
        <Box
          className={
            sportsValue?.title
              ? styles.filterSelectWrapperM
              : styles.filterSelectWrapperS
          }
        >
          <Select
            size="s"
            options={categoriesOptions}
            onChange={handleSelectChange(
              onCategoryChange,
              categoriesOptions,
              category.id
            )}
            value={category.id}
            disabled={sport.id === 0 || categoriesOptions.length <= 1}
            isDesktop={isDesktop}
            intentType={COLOR_SCHEME.SECONDARY}
            data-role="results-filters-categories"
          />
        </Box>
      )}
      <Box className={styles.filterSelectWrapperM}>
        <Select
          options={tournamentsOptions}
          size="s"
          className={styles.select}
          onChange={handleSelectChange(
            onTournamentChange,
            tournamentsOptions,
            tournament.id
          )}
          value={tournament.id}
          disabled={category.id === 0 || tournamentsOptions.length <= 1}
          isDesktop={isDesktop}
          intentType={COLOR_SCHEME.SECONDARY}
          data-role="results-filters-tournaments"
        />
      </Box>
    </Box>
  );
};

export default Filters;
