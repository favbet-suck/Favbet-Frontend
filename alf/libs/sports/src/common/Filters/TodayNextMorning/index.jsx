import { useI18n } from '@namespace/i18n';
import { NEXT_MORNING_FILTER } from '../../../constants';
import FilterItem from '../FilterItem';

const TodayNextMorning = ({ onSetFilter, filterValue }) => {
  const { t } = useI18n();
  return (
    <FilterItem
      isActive={Boolean(filterValue.nextMorning)}
      name={t('sportsbook.filtering.by.today')}
      onSetFilter={() =>
        onSetFilter({ [NEXT_MORNING_FILTER]: NEXT_MORNING_FILTER })
      }
    />
  );
};

export default TodayNextMorning;
