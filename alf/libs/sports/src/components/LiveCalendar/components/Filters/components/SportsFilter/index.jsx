import { MultiSelect } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

export const SportsFilter = ({
  sportsList,
  selectSport,
  selectedSports,
  intentType,
  'data-role': dataRole
}) => {
  const { t } = useI18n();

  const options = sportsList.map(({ sportId, sportName }) => ({
    title: sportName,
    value: String(sportId)
  }));

  return (
    <MultiSelect
      data-role={dataRole}
      options={options}
      isDesktop={true}
      onChange={selectSport}
      value={selectedSports}
      disabled={!options.length}
      intentType={intentType}
      title={
        !selectedSports.length
          ? t('live.calendar.selectSports')
          : t('live.calendar.selectedSports')
      }
      t={t}
      showSelectAll={true}
    />
  );
};
